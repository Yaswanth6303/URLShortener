package com.example.urlshortener.service;

import com.example.urlshortener.entity.ShortUrl;
import com.example.urlshortener.repository.ShortUrlRepository;
import com.example.urlshortener.util.ShortCodeGenerator;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Optional;

@Service
@Transactional
public class UrlShortenerService {

    private final ShortUrlRepository shortUrlRepository;
    private final ShortCodeGenerator shortCodeGenerator;

    public UrlShortenerService(ShortUrlRepository shortUrlRepository,
                               ShortCodeGenerator shortCodeGenerator) {
        this.shortUrlRepository = shortUrlRepository;
        this.shortCodeGenerator = shortCodeGenerator;
    }

    public ShortUrl createShortUrl(String originalUrl) {
        Optional<ShortUrl> existing = shortUrlRepository.findByOriginalUrl(originalUrl);
        if (existing.isPresent()) {
            return existing.get();
        }

        ShortUrl shortUrl = new ShortUrl();
        shortUrl.setOriginalUrl(originalUrl);

        // Two-step save: persist first to get the auto-generated DB ID,
        // then derive a collision-free short code from that unique ID.
        ShortUrl saved = shortUrlRepository.saveAndFlush(shortUrl);
        saved.setShortCode(shortCodeGenerator.encode(saved.getId()));
        return shortUrlRepository.save(saved);
    }

    @Transactional(readOnly = true)
    public Optional<String> getOriginalUrl(String shortCode) {
        return shortUrlRepository.findByShortCode(shortCode)
                .filter(url -> url.getExpiresAt() == null
                        || url.getExpiresAt().isAfter(LocalDateTime.now()))
                .map(ShortUrl::getOriginalUrl);
    }
}
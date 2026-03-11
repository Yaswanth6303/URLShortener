package com.example.urlshortener.util;

import org.springframework.stereotype.Component;

import java.math.BigInteger;

@Component
public class ShortCodeGenerator {

    private static final String BASE62_CHARS = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    private static final int BASE = BASE62_CHARS.length();
    private static final int CODE_LENGTH = 7;

    // 62^7 = 3.5 trillion unique codes
    private static final long CODE_SPACE = 3_521_614_606_208L;
    private static final long PRIME = 2_654_435_761L;
    private static final long INVERSE = 532_485_348_817L;
    private static final long OFFSET = 54_321L;

    private static final BigInteger BIG_PRIME = BigInteger.valueOf(PRIME);
    private static final BigInteger BIG_INVERSE = BigInteger.valueOf(INVERSE);
    private static final BigInteger BIG_MOD = BigInteger.valueOf(CODE_SPACE);

    /**
     * Converts a database ID into a fixed 7-character, non-sequential Base62 code.
     * Uses modular multiplicative hashing — a bijection, so zero collisions.
     */
    public String encode(long id) {
        long obfuscated = BigInteger.valueOf(id + OFFSET)
                .multiply(BIG_PRIME)
                .mod(BIG_MOD)
                .longValueExact();

        char[] code = new char[CODE_LENGTH];
        for (int i = CODE_LENGTH - 1; i >= 0; i--) {
            code[i] = BASE62_CHARS.charAt((int) (obfuscated % BASE));
            obfuscated /= BASE;
        }
        return new String(code);
    }

    /**
     * Decodes a 7-character Base62 code back into the original database ID.
     */
    public long decode(String shortCode) {
        long obfuscated = 0;
        for (int i = 0; i < shortCode.length(); i++) {
            obfuscated = obfuscated * BASE + BASE62_CHARS.indexOf(shortCode.charAt(i));
        }
        return BigInteger.valueOf(obfuscated)
                .multiply(BIG_INVERSE)
                .mod(BIG_MOD)
                .longValueExact() - OFFSET;
    }
}
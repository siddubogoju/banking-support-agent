// Security Configuration for PCI DSS Compliance

const securityConfig = {
    encryption: {
        method: 'AES-256-CBC',
        key: '<your-encryption-key>', // Replace with your secure key
        iv: '<your-initialization-vector>' // Replace with a secure IV
    },
    passwordPolicy: {
        minLength: 12,
        requiresUppercase: true,
        requiresLowercase: true,
        requiresNumbers: true,
        requiresSpecialChars: true
    },
    session: {
        timeout: 15 // in minutes
    },
    rateLimiting: {
        maxRequests: 100,
        timeframe: '15 minutes'
    },
    jwt: {
        expiry: '24h'
    },
    auditLogging: true,
    dataMasking: {
        enable: true,
        fields: ['cardNumber', 'SSN']
    },
    cors: {
        allowedOrigins: ['*'], // Update with your domains in production
        allowCredentials: true
    },
    secureHeaders: {
        featurePolicy: 'self',
        permissionsPolicy: 'self',
        strictTransportSecurity: true,
        contentSecurityPolicy: "default-src 'self'; script-src 'self'; object-src 'none';"
    }
};

module.exports = securityConfig;

# Environment and Secrets

## Categories

- public app config
- server secrets
- third-party integration credentials
- local AI credentials / shared secrets
- observability config

## Rules

- no service-role secrets in client bundles
- source platform tokens encrypted at rest
- home-node shared secret rotated safely
- `.env.example` kept accurate
- all missing-secret states handled honestly in dev UI

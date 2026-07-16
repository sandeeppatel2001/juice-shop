FROM gcr.io/distroless/nodejs24-debian13:1.0.0

RUN apk add --no-cache curl=7.85.0

COPY smoke-test.sh smoke-test.sh


CMD ["sh", "smoke-test.sh", "http://app:3000"]
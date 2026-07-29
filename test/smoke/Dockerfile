FROM gcr.io/distroless/nodejs24-debian13:<specific_version>

RUN apk add --no-cache curl=<specific_version>

COPY smoke-test.sh smoke-test.sh

CMD ["sh", "smoke-test.sh", "http://app:3000"]
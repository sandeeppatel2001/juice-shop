FROM alpine:latest
USER nobody
HEALTHCHECK CMD curl --fail http://localhost:3000/ || exit 1
RUN apk add --no-cache curl
RUN apk add curl

COPY smoke-test.sh smoke-test.sh

CMD ["sh", "smoke-test.sh", "http://app:3000"]
FROM gcr.io/distroless/nodejs24-debian13:1.0.0
USER nobody
HEALTHCHECK CMD curl --fail http://localhost:3000/ || exit 1
RUN apk add --no-cache curl=7.79.1
RUN apk add curl=7.79.1

COPY smoke-test.sh smoke-test.sh

CMD ["sh", "smoke-test.sh", "http://app:3000"]
FROM python:3.12-slim
WORKDIR /app
COPY server.py index.html catalog.json sw.js manifest.json 192.png 512.png ./
ENV KORTIJN_BIND=0.0.0.0 KORTIJN_DB=/data/catalog.sqlite KORTIJN_HTTPS=1
CMD ["python","server.py","--port","8765"]

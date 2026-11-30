# ---- 1단계: React(CRA, react-scripts) 빌드 → 결과물은 build/ 폴더 ----
# Node 20은 2026-04-30 지원 종료 → 지원 중인 LTS인 24 사용
FROM node:24-alpine AS build
WORKDIR /app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
# CRA는 REACT_APP_* 변수만 읽고, 빌드 시점에 코드에 박아 넣음 → ARG로 받기
ARG REACT_APP_API_URL=/api
ARG REACT_APP_KAKAO_CLIENT_ID
ARG REACT_APP_KAKAO_REDIRECT_URI
ENV REACT_APP_API_URL=$REACT_APP_API_URL \
    REACT_APP_KAKAO_CLIENT_ID=$REACT_APP_KAKAO_CLIENT_ID \
    REACT_APP_KAKAO_REDIRECT_URI=$REACT_APP_KAKAO_REDIRECT_URI
RUN yarn build

# ---- 2단계: Nginx로 서빙 + 리버스 프록시 ----
FROM nginx:1.30-alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80 443

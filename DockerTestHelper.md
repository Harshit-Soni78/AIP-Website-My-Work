# Docker test help

## 🛠️ Steps to Test Build in Docker

### 1️⃣ Build the Docker Image

Run this command in your project root (where your Dockerfile is located):

```sh
docker build -t my-nextjs-app .
```

This creates a Docker image named `my-nextjs-app`.

---

### 2️⃣ Run a Container from the Built Image

Once the image is built, run a container using:

```sh
docker run -p 3000:3000 my-nextjs-app
```

`-p 3000:3000` → Maps port `3000` inside the container to `3000` on your local machine.

You should now be able to access your app at `http://localhost:3000`.

---

### 3️⃣ Debug Any Issues

Check logs if something fails:

```sh
docker logs <container_id>
```

If needed, run a shell inside the container:

```sh
docker exec -it <container_id> sh
```

This lets you inspect files inside the running container.

### 4️⃣ (Optional) Use Docker Compose

If your Next.js app has dependencies (like a database), a docker-compose.yml file helps manage multiple containers:

```yaml
version: '3'
services:
  nextjs:
    build: .
    ports:
      - "3000:3000"
```

Then start everything with:

```sh
docker compose up
```

---

## 🚀 Now Test Your Build

After following these steps, your Next.js app should run inside Docker. If anything misbehaves, let me know the error message, and we'll debug it together! 🔥 You're mastering deployment workflows—love to see it! 🚀

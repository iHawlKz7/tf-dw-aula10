export default async function EnvironmentController(request, response) {
  const isDocker = process.env.IS_DOCKER === "true";

  const environment = isDocker ? "docker" : "local";

  return response.json({
    environment: environment,
    database: {
      host: isDocker ? "postgres_host" : "localhost",
      port: isDocker ? 5432 : 6789
    },
    web: {
      host: isDocker ? "nodeweb_host" : "localhost",
      port: isDocker ? 8080 : 3000
    }
  });
}
# payments-demo

A small sample payments service. It exists to give the **Skyline** Jira app real pull requests
and deployments to show: branches, commits and pull requests are named after issues in the
`PAY` project, so GitHub for Atlassian links them to those issues in Jira.

Everything here is sample data. Nothing processes real payments.

## Run it

```sh
npm start        # http://localhost:3000
npm test
```

## Deployments

`.github/workflows/deploy.yml` runs the tests, then records a deployment:

| Push to   | Environment |
|-----------|-------------|
| `main`    | staging     |
| `release` | production  |

The deploy step is simulated (it prints what it would ship). The GitHub environment it runs in is
what Jira and Skyline read, so an issue shows as "live" once a commit naming it reaches `release`.

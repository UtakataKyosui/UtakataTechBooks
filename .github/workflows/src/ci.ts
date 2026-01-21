// @ts-nocheck
import { Workflow, Job } from "ghats";

const ciJob = new Job("ci", {
    name: "Moon CI",
    runsOn: "ubuntu-latest",
    permissions: {
        contents: "read",
        "pull-requests": "write"
    }
})
    .uses("actions/checkout@v4", { with: { "fetch-depth": 0 } })
    .uses("moonrepo/setup-toolchain@v0", { with: { "auto-install": "true" } })
    .run("moon ci --color", { name: "Run moon ci" });

const ci = new Workflow("CI", {
    name: "CI",
    on: {
        push: { branches: ["main"] },
        pull_request: {},
    },
}).addJob(ciJob);

export default ci;

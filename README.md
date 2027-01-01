<!-- Made from data/ by scripts/build.ts. Edit docs/readme.template.md or data/, not README.md. -->

<picture>
  <img src="assets/banner.png" alt="Awesome Automation: find the tool for the job, and see which ones have stopped" width="100%">
</picture>

# Awesome Automation [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> Tools that do repeated work for you, sorted by the job. Every project is checked every week.

132 tools · 89 fully open source · last check 2027-01-01 · [search on the website](https://developerz-ai.github.io/awesome-automation/)

<sub>Kept by [developerz.ai](https://developerz.ai). [Who we are and how it stays alive](#who-keeps-this).</sub>

## Start here

| I want to | Look at first |
| --- | --- |
| [connect apps without writing code](#connect-apps-without-code) | [Activepieces](https://github.com/activepieces/activepieces), [n8n](https://github.com/n8n-io/n8n), [Node-RED](https://github.com/node-red/node-red), [Zapier](https://zapier.com) |
| [write workflows in code that survive a crash](#workflows-in-code) | [Airflow](https://github.com/apache/airflow), [Temporal](https://github.com/temporalio/temporal), [Trigger.dev](https://github.com/triggerdotdev/trigger.dev), [Windmill](https://github.com/windmill-labs/windmill) |
| [run scripts on a schedule and know when one fails](#run-on-a-schedule) | [Dagu](https://github.com/dagucloud/dagu), [Healthchecks](https://github.com/healthchecks/healthchecks) |
| [give a team AI agents that know the company's data](#ai-agents-for-a-business) | [Lindy](https://www.lindy.ai), [Onyx](https://github.com/onyx-dot-app/onyx), [Tesote AI](https://www.tesote.ai) |
| [build my own AI agents](#build-your-own-ai-agents) | [Dify](https://github.com/langgenius/dify), [LangGraph](https://github.com/langchain-ai/langgraph), [Mastra](https://github.com/mastra-ai/mastra) |
| [automate invoices, books and reports](#finance-and-invoices) | [ERPNext](https://github.com/frappe/erpnext), [Invoice Ninja](https://github.com/invoiceninja/invoiceninja) |
| [read, sort and sign documents](#documents-and-signatures) | [Docling](https://github.com/docling-project/docling), [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) |
| [click through websites or collect data from them](#websites-and-browsers) | [Browser Use](https://github.com/browser-use/browser-use), [changedetection.io](https://github.com/dgtlmoon/changedetection.io), [Playwright](https://github.com/microsoft/playwright) |
| [automate my own computer](#desktop-and-office-work) | [AutoHotkey](https://github.com/AutoHotkey/AutoHotkey), [Robot Framework](https://github.com/robotframework/robotframework) |
| [automate the work around code](#software-engineering) | [Renovate](https://github.com/renovatebot/renovate), [developerz.ai](https://developerz.ai), [pre-commit](https://github.com/pre-commit/pre-commit) |
| [set up servers and cloud the same way each time](#servers-and-cloud) | [Ansible](https://github.com/ansible/ansible), [OpenTofu](https://github.com/opentofu/opentofu) |
| [test an app without clicking](#testing) | [k6](https://github.com/grafana/k6), [Maestro](https://github.com/mobile-dev-inc/Maestro) |
| [send notifications or answer customers](#messages-and-support) | [Apprise](https://github.com/caronc/apprise), [ntfy](https://github.com/binwiederhier/ntfy) |
| [move data between systems](#move-data) | [Airbyte](https://github.com/airbytehq/airbyte), [dbt](https://github.com/dbt-labs/dbt) |
| [build an internal tool or a form quickly](#internal-tools-and-forms) | [Appsmith](https://github.com/appsmithorg/appsmith), [NocoDB](https://github.com/nocodb/nocodb) |
| [automate newsletters, posts and sales](#marketing-and-sales) | [listmonk](https://github.com/knadh/listmonk), [Mautic](https://github.com/mautic/mautic) |
| [automate my home](#home) | [Home Assistant](https://github.com/home-assistant/core) |

Many tools, little time? One or two of these are enough. Start with the job that costs you the most hours.

## It stopped, use this instead

Old articles and lists still recommend these. Check here before you build on one.

| Stopped | What happened | Use instead |
| --- | --- | --- |
| [AutoGen](https://github.com/microsoft/autogen) | archived, November 2026 | [Microsoft Agent Framework](https://github.com/microsoft/agent-framework), [LangGraph](https://github.com/langchain-ai/langgraph) |
| [Azkaban](https://github.com/azkaban/azkaban) | no change since August 2023 | [Airflow](https://github.com/apache/airflow), [Kestra](https://github.com/kestra-io/kestra) |
| [Beehive](https://github.com/muesli/beehive) | no change since December 2021 | [Huginn](https://github.com/huginn/huginn), [n8n](https://github.com/n8n-io/n8n) |
| [CasperJS](https://github.com/casperjs/casperjs) | archived, June 2020 | [Playwright](https://github.com/microsoft/playwright), [Puppeteer](https://github.com/puppeteer/puppeteer) |
| [CDK for Terraform](https://github.com/hashicorp/terraform-cdk) | ended by HashiCorp, December 2025 | [Pulumi](https://github.com/pulumi/pulumi), [OpenTofu](https://github.com/opentofu/opentofu) |
| [Conductor by Netflix](https://github.com/Netflix/conductor) | archived, December 2023 | [Conductor](https://github.com/conductor-oss/conductor) |
| [Cronicle](https://github.com/jhuckaby/Cronicle) | ended by its maker, December 2026 | [xyOps](https://github.com/pixlcore/xyops) |
| [Flowise](https://github.com/FlowiseAI/Flowise) | archived, August 2026 | [Langflow](https://github.com/langflow-ai/langflow), [Dify](https://github.com/langgenius/dify) |
| [Hammerspoon 1](https://github.com/Hammerspoon/hammerspoon) | archived, November 2026 | [Hammerspoon 2](https://github.com/Hammerspoon/Hammerspoon2) |
| [Headless Recorder](https://github.com/checkly/headless-recorder) | archived, December 2022 | [Playwright](https://github.com/microsoft/playwright), [Selenium IDE](https://github.com/SeleniumHQ/selenium-ide) |
| [LaVague](https://github.com/lavague-ai/LaVague) | no change since January 2025 | [Browser Use](https://github.com/browser-use/browser-use), [Stagehand](https://github.com/browserbase/stagehand) |
| [Oozie](https://github.com/apache/oozie) | archived, March 2025 | [Airflow](https://github.com/apache/airflow) |
| [PhantomJS](https://github.com/ariya/phantomjs) | archived, May 2023 | [Playwright](https://github.com/microsoft/playwright), [Puppeteer](https://github.com/puppeteer/puppeteer) |
| [Protractor](https://github.com/angular/protractor) | archived, July 2024 | [Playwright](https://github.com/microsoft/playwright), [WebdriverIO](https://github.com/webdriverio/webdriverio) |
| [PyAutoGUI](https://github.com/asweigart/pyautogui) | no change since June 2023 | [Robot Framework](https://github.com/robotframework/robotframework), [RPA Framework](https://github.com/robocorp/rpaframework) |
| [SuperAGI](https://github.com/TransformerOptimus/SuperAGI) | no change since January 2025 | [CrewAI](https://github.com/crewAIInc/crewAI), [LangGraph](https://github.com/langchain-ai/langgraph) |
| [Swarm by OpenAI](https://github.com/openai/swarm) | replaced by its makers, April 2026 | [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) |
| [taskt](https://github.com/saucepleez/taskt) | no change since May 2020 | [Robot Framework](https://github.com/robotframework/robotframework), [AutoHotkey](https://github.com/AutoHotkey/AutoHotkey) |
| [Watchtower](https://github.com/containrrr/watchtower) | archived, December 2025 | [What's Up Docker](https://github.com/getwud/wud), [Diun](https://github.com/crazy-max/diun) |

## How to read the list

- The first lines of a section are what we would look at first. The others are behind "more", from A to Z.
- **open source**: all of it. **open core**: open, with paid parts. **source available**: you can read and mostly run it, but the licence limits what you may do. **closed**: a product you rent.
- No stars here. They show age and fame, not if a tool fits.
- Facts and licences come from the pages of each project. We did not test the tools: try one before you build on it.
- ◆ made by people who keep this list. Same rules as everyone, at most 4, never first.

## Connect Apps Without Code

- [Activepieces](https://github.com/activepieces/activepieces) - Visual builder that connects apps and AI models; new connectors are small TypeScript packages. **Pick it when** you want to host it yourself and add your own connectors. <sub>open core</sub>
- [n8n](https://github.com/n8n-io/n8n) - Visual workflows with code steps and AI agents, in the cloud or on your server. **Pick it when** you mix ready connectors with your own code. The licence allows use inside your company, not selling it as a service. <sub>source available</sub>
- [Node-RED](https://github.com/node-red/node-red) - Draws event-driven flows in the browser; common with sensors, MQTT and small devices. **Pick it when** hardware or a Raspberry Pi is part of it. <sub>open source</sub>
- [Zapier](https://zapier.com) - Hosted service that connects thousands of web apps with triggers and actions. **Pick it when** you never want to run a server and the app you need is rare. <sub>closed · free plan</sub>

<details>
<summary><b>6 more</b>: Automatisch, Huginn, IFTTT, Make, Pipedream, Power Automate</summary>

- [Automatisch](https://github.com/automatisch/automatisch) - Self-hosted business automation that works like Zapier. Last change in January 2026. <sub>open core</sub>
- [Huginn](https://github.com/huginn/huginn) - Agents that watch websites and events and act for you, on your own server. <sub>open source</sub>
- [IFTTT](https://ifttt.com) - Simple "if this, then that" rules between web services, phones and smart home devices. <sub>closed · free plan</sub>
- [Make](https://www.make.com) - Hosted visual builder for scenarios with branches, loops and data mapping. <sub>closed · free plan</sub>
- [Pipedream](https://pipedream.com) - Hosted workflows and ready API actions, with code steps and managed logins. <sub>source available · free plan</sub>
- [Power Automate](https://www.microsoft.com/en-us/power-platform/products/power-automate) - Microsoft's flows for Microsoft 365, other apps and the Windows desktop. <sub>closed</sub>

</details>

## Workflows in Code

- [Airflow](https://github.com/apache/airflow) - Plans, runs and watches batch workflows written in Python. **Pick it when** a data team runs batch jobs at fixed times. <sub>open source</sub>
- [Temporal](https://github.com/temporalio/temporal) - Runs workflows that continue where they stopped after a crash, with SDKs for several languages. **Pick it when** a lost step costs money and you can run a cluster or pay for the cloud. <sub>open source</sub>
- [Trigger.dev](https://github.com/triggerdotdev/trigger.dev) - Long-running tasks and AI workflows in TypeScript, with retries, queues and schedules. **Pick it when** your app is TypeScript and you want jobs without limits on time. <sub>open source</sub>
- [Windmill](https://github.com/windmill-labs/windmill) - Turns scripts into workflows, schedules and small web apps. **Pick it when** a team has many scripts and wants one place for them. <sub>open core</sub>

<details>
<summary><b>10 more</b>: Argo Workflows, Conductor, Dagster, DBOS, Elsa, Hatchet, Inngest, Kestra, Prefect, Restate</summary>

- [Argo Workflows](https://github.com/argoproj/argo-workflows) - Runs each step of a workflow as a container on Kubernetes. <sub>open source</sub>
- [Conductor](https://github.com/conductor-oss/conductor) - Durable workflows across services and AI agents. Started at Netflix. <sub>open source</sub>
- [Dagster](https://github.com/dagster-io/dagster) - Builds and watches data pipelines around the tables and files they make. <sub>open source</sub>
- [DBOS](https://github.com/dbos-inc/dbos-transact-ts) - Durable workflows and queues as a library, with Postgres as the only server. <sub>open source</sub>
- [Elsa](https://github.com/elsa-workflows/elsa-core) - Workflow engine for .NET apps. <sub>open source</sub>
- [Hatchet](https://github.com/hatchet-dev/hatchet) - Background tasks and durable workflows for Python, TypeScript, Go and Ruby. <sub>open source</sub>
- [Inngest](https://github.com/inngest/inngest) - Step functions started by events, for serverless and normal servers. <sub>source available</sub>
- [Kestra](https://github.com/kestra-io/kestra) - Workflows as YAML, for data, servers and business processes. <sub>open source</sub>
- [Prefect](https://github.com/PrefectHQ/prefect) - Turns Python functions into workflows with retries, schedules and a dashboard. <sub>open source</sub>
- [Restate](https://github.com/restatedev/restate) - Makes functions and services durable, so they finish after a failure. <sub>source available</sub>

</details>

## Run on a Schedule

- [Dagu](https://github.com/dagucloud/dagu) - Runs scripts, SSH commands and containers from YAML files, with a web page to watch them. **Pick it when** cron is not enough and a big platform is too much. <sub>open source</sub>
- [Healthchecks](https://github.com/healthchecks/healthchecks) - Waits for a ping from each job and tells you when one did not come. **Pick it when** you have cron jobs and would not notice if one stopped. <sub>open source</sub>

<details>
<summary><b>3 more</b>: Dkron, Ofelia, xyOps</summary>

- [Dkron](https://github.com/dkron-io/dkron) - Cron on several machines, which keeps going when one fails. <sub>open source</sub>
- [Ofelia](https://github.com/mcuadros/ofelia) - Cron for Docker: runs jobs in containers on a schedule. <sub>open source</sub>
- [xyOps](https://github.com/pixlcore/xyops) - Schedules jobs on many servers, with visual workflows, monitoring and alerts. The successor of Cronicle. <sub>open source</sub>

</details>

## AI Agents for a Business

- [Lindy](https://www.lindy.ai) - Hosted AI assistant that connects to a team's tools and does tasks in them. **Pick it when** a small team wants help with mail, meetings and follow-ups. <sub>closed</sub>
- [Onyx](https://github.com/onyx-dot-app/onyx) - AI chat and search over a company's documents and apps, with any model. **Pick it when** people lose time looking for answers and the data must stay with you. <sub>open core</sub>
- [Tesote AI](https://www.tesote.ai) ◆ - AI agents that read the systems a company already runs on, starting with finance. A person approves what is hard to undo. **Pick it when** you want cash position, reports and daily operations from your banks and ERP in one place. Hosted; the price is set on a call. <sub>closed</sub>

<details>
<summary><b>4 more</b>: Dust, Glean, Gumloop, Relevance AI</summary>

- [Dust](https://dust.tt) - Agents that a team builds and shares, connected to its knowledge and tools. <sub>closed</sub>
- [Glean](https://www.glean.com) - Search, assistant and agents over the data of a large company. <sub>closed</sub>
- [Gumloop](https://www.gumloop.com) - Agent builder for teams, where IT controls who can reach what. <sub>closed</sub>
- [Relevance AI](https://relevanceai.com) - AI agents for sales and revenue teams. <sub>closed</sub>

</details>

See also: [Zapier](https://zapier.com), [Sim](https://github.com/simstudioai/sim).

## Build Your Own AI Agents

- [Dify](https://github.com/langgenius/dify) - Visual editor for AI apps: models, documents, tools and a ready API. **Pick it when** you want an AI app with little code, on your own server. <sub>open source</sub>
- [LangGraph](https://github.com/langchain-ai/langgraph) - Builds agents as graphs with saved state, in Python. **Pick it when** you write Python and need control over each step. <sub>open source</sub>
- [Mastra](https://github.com/mastra-ai/mastra) - TypeScript framework for agents, workflows and memory. **Pick it when** you write TypeScript. <sub>open core</sub>

<details>
<summary><b>6 more</b>: Composio, CrewAI, Langflow, Microsoft Agent Framework, OpenAI Agents SDK, Sim</summary>

- [Composio](https://github.com/ComposioHQ/composio) - Gives agents tools for many apps and handles the logins. <sub>open source</sub>
- [CrewAI](https://github.com/crewAIInc/crewAI) - Python framework where several agents with roles work on one task. <sub>open source</sub>
- [Langflow](https://github.com/langflow-ai/langflow) - Draws agents and AI workflows, and serves them as an API or MCP server. <sub>open source</sub>
- [Microsoft Agent Framework](https://github.com/microsoft/agent-framework) - Agents and workflows in Python and .NET. The successor of AutoGen. <sub>open source</sub>
- [OpenAI Agents SDK](https://github.com/openai/openai-agents-python) - Small Python framework for workflows with several agents. <sub>open source</sub>
- [Sim](https://github.com/simstudioai/sim) - Workspace where a team builds background agents from its processes. <sub>open core</sub>

</details>

## Finance and Invoices

- [ERPNext](https://github.com/frappe/erpnext) - Accounting, stock, orders and staff in one system that you can host. **Pick it when** a company wants one open system and has someone to set it up. <sub>open source</sub>
- [Invoice Ninja](https://github.com/invoiceninja/invoiceninja) - Invoices, quotes, payments and time tracking, with invoices that repeat on their own. **Pick it when** a freelancer or small firm mostly sends invoices. <sub>source available</sub>

<details>
<summary><b>8 more</b>: Actual, Akaunting, Firefly III, Midday, Numeric, Odoo, Ramp, Vic.ai</summary>

- [Actual](https://github.com/actualbudget/actual) - Personal budget that lives on your device and syncs between devices. <sub>open source</sub>
- [Akaunting](https://github.com/akaunting/akaunting) - Online accounting for small businesses and freelancers. <sub>source available</sub>
- [Firefly III](https://github.com/firefly-iii/firefly-iii) - Personal finances on your server, with rules that sort transactions. <sub>open source</sub>
- [Midday](https://github.com/midday-ai/midday) - Invoices, time tracking and matching of receipts for people who work alone. <sub>open source</sub>
- [Numeric](https://www.numeric.io) - Month-end close and reports for finance teams. <sub>closed</sub>
- [Odoo](https://github.com/odoo/odoo) - Business apps that work together: sales, accounting, stock, website. Some apps are only in the paid edition. <sub>open source</sub>
- [Ramp](https://ramp.com) - Company cards, expenses and paying bills. <sub>closed · free plan</sub>
- [Vic.ai](https://www.vic.ai) - Reads supplier invoices and prepares them for approval and payment. <sub>closed</sub>

</details>

See also: [Tesote AI](https://www.tesote.ai).

## Documents and Signatures

- [Docling](https://github.com/docling-project/docling) - Turns PDF, Word and other files into clean text and tables, as a Python library. **Pick it when** a program or an AI model must read documents. <sub>open source</sub>
- [Paperless-ngx](https://github.com/paperless-ngx/paperless-ngx) - Scans, reads, tags and archives documents on your own server. **Pick it when** you want all paper and PDF files in one place you can search. <sub>open source</sub>

<details>
<summary><b>3 more</b>: Documenso, DocuSeal, Stirling PDF</summary>

- [Documenso](https://github.com/documenso/documenso) - Sends documents for signature, hosted by you or by them. <sub>open core</sub>
- [DocuSeal](https://github.com/docusealco/docuseal) - PDF forms that people fill in and sign online, with an API. <sub>open source</sub>
- [Stirling PDF](https://github.com/Stirling-Tools/Stirling-PDF) - Edits, splits, merges, converts and signs PDF files, with an API on your server. <sub>open core</sub>

</details>

## Websites and Browsers

- [Browser Use](https://github.com/browser-use/browser-use) - Gives an AI agent a browser and a task in plain words. **Pick it when** the page changes often or the steps are not known before. <sub>open source</sub>
- [changedetection.io](https://github.com/dgtlmoon/changedetection.io) - Watches web pages and sends a message when something changes. **Pick it when** you only need to know that a price or a text changed. <sub>open source</sub>
- [Playwright](https://github.com/microsoft/playwright) - Drives Chromium, Firefox and WebKit from code, for tests and for work. **Pick it when** you can write the steps as code. <sub>open source</sub>

<details>
<summary><b>9 more</b>: Apify, Browserbase, Crawlee, Firecrawl, Puppeteer, Scrapy, Selenium, Skyvern, Stagehand</summary>

- [Apify](https://apify.com) - Runs scrapers in the cloud and sells ready ones for many sites. <sub>closed · free plan</sub>
- [Browserbase](https://www.browserbase.com) - Hosted browsers for scripts and AI agents. <sub>closed · free plan</sub>
- [Crawlee](https://github.com/apify/crawlee) - Library for crawlers in JavaScript and TypeScript, with queues, retries and storage. <sub>open source</sub>
- [Firecrawl](https://github.com/firecrawl/firecrawl) - Turns websites into Markdown or data for AI, as an API or on your server. <sub>open source</sub>
- [Puppeteer](https://github.com/puppeteer/puppeteer) - Controls Chrome and Firefox from JavaScript. <sub>open source</sub>
- [Scrapy](https://github.com/scrapy/scrapy) - Python framework for crawling many pages and saving the data. <sub>open source</sub>
- [Selenium](https://github.com/SeleniumHQ/selenium) - Controls browsers through the WebDriver standard, from many languages. <sub>open source</sub>
- [Skyvern](https://github.com/Skyvern-AI/skyvern) - Does browser tasks with AI that looks at the page, for sites without an API. <sub>open source</sub>
- [Stagehand](https://github.com/browserbase/stagehand) - Browser SDK where a step is code or a sentence. <sub>open source</sub>

</details>

## Desktop and Office Work

- [AutoHotkey](https://github.com/AutoHotkey/AutoHotkey) - Hotkeys, text shortcuts and scripts for Windows. **Pick it when** you use Windows and repeat the same keys and clicks. <sub>open source</sub>
- [Robot Framework](https://github.com/robotframework/robotframework) - Tests and office robots written as readable steps, with many libraries. **Pick it when** a team, not one person, must read and keep the steps. <sub>open source</sub>

<details>
<summary><b>5 more</b>: Espanso, Hammerspoon 2, RPA Framework, Shortcuts, TagUI</summary>

- [Espanso](https://github.com/espanso/espanso) - Types long texts for a short keyword, on Windows, macOS and Linux. <sub>open source</sub>
- [Hammerspoon 2](https://github.com/Hammerspoon/Hammerspoon2) - Scripts windows, keys and apps on macOS. The new version by the maker of Hammerspoon. <sub>open source</sub>
- [RPA Framework](https://github.com/robocorp/rpaframework) - Python libraries for Excel, PDF, mail, browser and desktop robots. <sub>open source</sub>
- [Shortcuts](https://support.apple.com/guide/shortcuts/welcome/ios) - Apple's built-in app that joins actions of other apps into one tap. <sub>closed</sub>
- [TagUI](https://github.com/aisingapore/TagUI) - Command-line robot that clicks and types on websites and the desktop from simple scripts. <sub>open source</sub>

</details>

## Software Engineering

- [Renovate](https://github.com/renovatebot/renovate) - Opens pull requests that update dependencies, in many languages. **Pick it when** you want updates in groups, on a schedule, with your own rules. <sub>open source</sub>
- [developerz.ai](https://developerz.ai) ◆ - AI engineers in a GitHub app: they plan, write, review and maintain code on your servers, with your own AI key. **Pick it when** you want issues and pull requests handled from start to end, not only comments on them. Invite only; free with limits for personal open source. <sub>closed · free plan</sub>
- [pre-commit](https://github.com/pre-commit/pre-commit) - Runs checks before each Git commit, in any language. **Pick it when** mistakes should stop before they reach a pull request. <sub>open source</sub>

<details>
<summary><b>10 more</b>: act, CodeRabbit, Dagger, Dependabot, Devin, just, OpenHands, Release Please, semantic-release, Task</summary>

- [act](https://github.com/nektos/act) - Runs GitHub Actions on your own computer. <sub>open source</sub>
- [CodeRabbit](https://www.coderabbit.ai) - Reviews pull requests with AI and explains the changes. <sub>closed · free plan</sub>
- [Dagger](https://github.com/dagger/dagger) - Build and test pipelines as code that run the same on a laptop and in CI. <sub>open source</sub>
- [Dependabot](https://github.com/dependabot/dependabot-core) - GitHub's own pull requests for updates and security fixes. <sub>open source</sub>
- [Devin](https://devin.ai) - AI agent in the cloud that takes a coding task and opens a pull request. <sub>closed · free plan</sub>
- [just](https://github.com/casey/just) - Saves the commands of a project in one file and runs them by name. <sub>open source</sub>
- [OpenHands](https://github.com/OpenHands/OpenHands) - Runs coding agents on your computer or server, from one place. <sub>open source</sub>
- [Release Please](https://github.com/googleapis/release-please) - Keeps a release pull request with the changelog and the next version. <sub>open source</sub>
- [semantic-release](https://github.com/semantic-release/semantic-release) - Picks the version from commit messages and publishes the package. <sub>open source</sub>
- [Task](https://github.com/go-task/task) - Runs project commands from a YAML file, and skips what is already done. <sub>open source</sub>

</details>

## Servers and Cloud

- [Ansible](https://github.com/ansible/ansible) - Sets up servers over SSH from YAML files, with nothing installed on them. **Pick it when** you have machines to configure. <sub>open source</sub>
- [OpenTofu](https://github.com/opentofu/opentofu) - Describes cloud resources in files, then creates and changes them. The open fork of Terraform. **Pick it when** you have cloud resources to create. <sub>open source</sub>

<details>
<summary><b>5 more</b>: Diun, Pulumi, Rundeck, StackStorm, What's Up Docker</summary>

- [Diun](https://github.com/crazy-max/diun) - Tells you when a Docker image has a new version. <sub>open source</sub>
- [Pulumi](https://github.com/pulumi/pulumi) - Cloud resources in TypeScript, Python, Go and other languages. <sub>open source</sub>
- [Rundeck](https://github.com/rundeck/rundeck) - Lets others run your scripts safely from a web page, with rights and logs. <sub>open source</sub>
- [StackStorm](https://github.com/StackStorm/st2) - Reacts to events from monitoring and runs the repair steps. <sub>open source</sub>
- [What's Up Docker](https://github.com/getwud/wud) - Watches your containers for new image versions, tells you, and can update them. <sub>open source</sub>

</details>

## Testing

- [k6](https://github.com/grafana/k6) - Load tests written in JavaScript, run from the command line. **Pick it when** you want to know how many users the app can take. <sub>open source</sub>
- [Maestro](https://github.com/mobile-dev-inc/Maestro) - Tests mobile and web apps with short YAML flows. **Pick it when** the app is on a phone and you want tests the same day. <sub>open source</sub>

<details>
<summary><b>6 more</b>: Appium, Cypress, Selenium IDE, TestCafe, UI Debugger MCP, WebdriverIO</summary>

- [Appium](https://github.com/appium/appium) - Controls mobile, desktop and web apps through the WebDriver standard. <sub>open source</sub>
- [Cypress](https://github.com/cypress-io/cypress) - Browser and component tests in JavaScript, with a view of every step. <sub>open source</sub>
- [Selenium IDE](https://github.com/SeleniumHQ/selenium-ide) - Records clicks in the browser and plays them again. <sub>open source</sub>
- [TestCafe](https://github.com/DevExpress/testcafe) - Browser tests in Node.js that need no browser driver. <sub>open source</sub>
- [UI Debugger MCP](https://github.com/developerz-ai/ui-debugger-mcp) ◆ - Lets a coding agent use the app it wrote, in a browser, on the desktop or on Android, and report what is broken. <sub>open source</sub>
- [WebdriverIO](https://github.com/webdriverio/webdriverio) - Browser and mobile tests for Node.js, on WebDriver and Appium. <sub>open source</sub>

</details>

See also: [Playwright](https://github.com/microsoft/playwright), [Robot Framework](https://github.com/robotframework/robotframework), [Selenium](https://github.com/SeleniumHQ/selenium).

## Messages and Support

- [Apprise](https://github.com/caronc/apprise) - Sends one message to almost any service: chat, mail, SMS, push. **Pick it when** a script must tell people something, and they use different apps. <sub>open source</sub>
- [ntfy](https://github.com/binwiederhier/ntfy) - Push messages to your phone or desktop from one HTTP request. **Pick it when** you want a message from a script in one line. <sub>open source</sub>

<details>
<summary><b>3 more</b>: Chatwoot, Novu, Typebot</summary>

- [Chatwoot](https://github.com/chatwoot/chatwoot) - Support desk for live chat, mail and social messages, with rules that sort them. <sub>open core</sub>
- [Novu](https://github.com/novuhq/novu) - Notifications for your product: inbox, mail, SMS and chat through one API. <sub>open core</sub>
- [Typebot](https://github.com/baptisteArno/typebot.io) - Draws chatbots that ask questions, collect answers and call other services. <sub>source available</sub>

</details>

## Move Data

- [Airbyte](https://github.com/airbytehq/airbyte) - Copies data from apps and databases into a warehouse, with many ready connectors. **Pick it when** you need data from many apps in one place. <sub>source available</sub>
- [dbt](https://github.com/dbt-labs/dbt) - Turns raw tables into clean ones with SQL, tests and versions. **Pick it when** the data is already there and needs order. <sub>open source</sub>

<details>
<summary><b>4 more</b>: Debezium, Meltano, Nango, NiFi</summary>

- [Debezium](https://github.com/debezium/debezium) - Streams every change of a database as events. <sub>open source</sub>
- [Meltano](https://github.com/meltano/meltano) - Data pipelines from connectors and config files, kept in Git. <sub>open source</sub>
- [Nango](https://github.com/NangoHQ/nango) - Logins and ready API calls for the apps your product connects to. <sub>source available</sub>
- [NiFi](https://github.com/apache/nifi) - Draws flows that move and change data between systems, with a record of each piece. <sub>open source</sub>

</details>

## Internal Tools and Forms

- [Appsmith](https://github.com/appsmithorg/appsmith) - Admin panels and dashboards on top of your databases and APIs. **Pick it when** the data is already in a database. <sub>open source</sub>
- [NocoDB](https://github.com/nocodb/nocodb) - Turns a database into a shared spreadsheet with forms and automations. **Pick it when** a spreadsheet grew too big. <sub>source available</sub>

<details>
<summary><b>5 more</b>: Baserow, Budibase, Formbricks, Retool, ToolJet</summary>

- [Baserow](https://github.com/baserow/baserow) - Databases, forms, apps and automations without code. <sub>open core</sub>
- [Budibase](https://github.com/Budibase/budibase) - Internal apps, automations and agents on your data. <sub>open source</sub>
- [Formbricks](https://github.com/formbricks/formbricks) - Surveys in an app, on a website, by link or by mail. <sub>open core</sub>
- [Retool](https://retool.com) - Internal tools from ready parts, connected to databases and APIs. <sub>closed</sub>
- [ToolJet](https://github.com/ToolJet/ToolJet) - Internal tools with a visual editor, on your own server. <sub>open source</sub>

</details>

## Marketing and Sales

- [listmonk](https://github.com/knadh/listmonk) - Newsletters and mailing lists from one program and a Postgres database. **Pick it when** you send newsletters and have your own mail server or mail API. <sub>open source</sub>
- [Mautic](https://github.com/mautic/mautic) - Campaigns that react to what people do: mail, forms, pages, points. **Pick it when** different people must get different messages over weeks. <sub>open source</sub>

<details>
<summary><b>2 more</b>: Postiz, Twenty</summary>

- [Postiz](https://github.com/gitroomhq/postiz-app) - Plans and publishes posts on social networks. <sub>open source</sub>
- [Twenty](https://github.com/twentyhq/twenty) - CRM that you can host and change, with workflows. <sub>open core</sub>

</details>

## Home

- [Home Assistant](https://github.com/home-assistant/core) - Connects lights, sensors and devices of many brands, at home and without a cloud. **Pick it when** you start today. <sub>open source</sub>

<details>
<summary><b>2 more</b>: ESPHome, openHAB</summary>

- [ESPHome](https://github.com/esphome/esphome) - Makes your own sensors and switches from cheap chips with a YAML file. <sub>open source</sub>
- [openHAB](https://www.openhab.org) - Home automation in Java, with rules and many brands. <sub>open source</sub>

</details>

## Add a tool

Yours is welcome, also when it is new. [Open a pull request or an issue](CONTRIBUTING.md): one line in a file, an answer within 7 days.

## Who Keeps This

Lists like this die when their people run out of time. This one is kept by [developerz.ai](https://developerz.ai): AI engineers that plan, write, review and ship code.

- **Every week** a job looks at every project and opens an issue when one is archived, gone or silent for a year.
- **Every pull request** is answered within 7 days. A person decides what gets in.
- **The rules are public:** what the AI may do here is in [`.dz/`](.dz), and why it is built this way in [`docs/`](docs/README.md).

People who keep this list also work on [Tesote AI](https://www.tesote.ai), AI agents that run on your company's own data, starting with finance, and on [Awesome Bun](https://github.com/developerz-ai/awesome-bun), tested packages for the Bun runtime.

## Licence

[CC0](LICENSE): take it, no credit needed.

# Work Log

<!-- Edit this file to update the Work log section. See content/USAGE.md for the format. -->
<!-- Roles and projects appear on the site in the same order as in this file. -->

<!-- Project state: "- status: running" shows a green Running dot, "- status: completed" shows Completed.
     Without a status line, projects under a role with "- badge: current" show Running, all others Completed. -->

<!-- Section header. {roles} and {projects} are replaced with the counts. -->
- title: Work log
- command: git log --graph
- intro: {roles} · {projects}. Open a project to see what I did.

## Cloud and Platform Engineer | zeb
- when: May 2026 – Present
- where: Chennai, India
- badge: current

### AWS Enterprise Grafana & OTEL Implementation
- domain: Retail
- status: running
- stack: AWS, Amazon EKS, Grafana OSS, Grafana Alloy, Grafana Loki, Grafana Mimir, Grafana Alloy Proxy, Terraform, YACE, Prometheus, DevOps, CI/CD, Reliability Operations

- [OBSERVABILITY] Designed and deployed a centralized **OpenTelemetry observability architecture** using **Grafana Alloy**, deploying Alloy Edge instances across existing workload AWS EKS clusters and an Alloy Proxy in a centralized AWS observability account to consolidate log ingestion from multiple AWS accounts.
- [GRAFANA] Upgrade and maintain **Grafana Loki** for centralized log storage and querying, and modernize **Grafana Mimir from Classic to Ingestion Storage architecture**, leveraging Confluent Kafka topics for scalable metric ingestion and storage, with **YACE** scraping AWS Lambda, RDS, API Gateway, and ECS metrics.
- [PRODUCTION SUPPORT] Develop centralized **Grafana Metrics dashboards to monitor** and visualize AWS infrastructure metrics across cloud resources for Production support.
- [COLLABORATION] Collaborated with **cross functional engineering teams on Grafana and OpenTelemetry adoption**, providing technical guidance and mentoring on observability architecture, configuration, and operational best practices.
- [CI/CD] Set up repositories for new infrastructure modules and ECS application deployments, enabling development teams to **streamline deployment workflows with GitHub Actions** across development and production environments.
- [AI AGENTS] Built a centralized platform engineering workspace repository with preconfigured context and security guardrails for Claude and GitHub Copilot, enabling consistent AI-assisted workflows while preventing AI agents from accessing sensitive Terraform secrets and operational configurations.

### AWS Enterprise Cloud Modernization
- domain: Finance
- status: completed
- stack: AWS, AWS Control Tower, AWS Organizations, AWS Config, AWS IAM Identity Center (SSO), Service Control Policies (SCPs), Amazon ECS, Amazon Aurora, Amazon ElastiCache for Redis, AWS Lambda, Amazon EFS, AWS WAF, Amazon CloudFront, AWS DataSync, Terraform, DevOps, CI/CD

- [WAFR] Conducted a **Well-Architected Framework Review (WAFR)** to assess the existing AWS environment, identify infrastructure and governance gaps, and define remediation requirements in collaboration with business stakeholders.
- [SECURITY] Established **AWS Control Tower** from the ground up, implementing multi-account governance using AWS Config and Service Control Policies (SCPs), and configured **AWS IAM Identity Center (SSO)** with least-privilege access for **15 teams** through role-based permission sets.
- [AWS] Migrated the sandbox environment from the legacy AWS account to a newly established account, separating Production and Non-Production environments and provisioning the required infrastructure, including ECS, Aurora, ElastiCache for Redis, Lambda, EFS, AWS WAF, and CloudFront, via **modular Terraform**.
- [AWS NETWORKING] Designed the **AWS network architecture** from the ground up, including VPCs, subnets, route tables, Network ACLs, security groups, and VPC endpoints, and established secure VPC peering across AWS accounts and with **MongoDB Atlas**.
- [DATA] Migrated **70 TB of EFS data** from the legacy account to the new AWS account using **AWS DataSync** Enhanced mode with an agent-based approach.
- [SCM] Migrated **30 AWS CodeCommit repositories** to GitHub using automated migration workflows and migrated **10 Jenkins jobs** to GitHub Actions, improving source control and CI/CD standardization.
- [COLLABORATION] Led the engineering activities for the **sandbox cutover**, coordinating infrastructure migration and validation to minimize the risk of disruption to Production workloads running in the legacy AWS account.

### AWS Enterprise Cloud Implementation
- domain: Education
- status: completed
- stack: AWS, ECS, Aurora, CDN, AWS Control Tower, DevSecOps, Blue/Green Deployment, API Gateway, Terraform, DevOps, CI/CD

- [ENGINEERING] Designed and implemented a production-ready **cloud-native AWS platform** from the ground up for a university athletics product, modernizing a local environment hosting MySQL databases and two applications: **Public** and **Internal** application
- [AWS] Architected and deployed both applications on **Amazon ECS** using **Blue/Green deployments**, along with Aurora, **Lambda**, and a CDN via **modular Terraform**, enabling controlled releases, reduced deployment risk, and production-ready application delivery.
- [AWS NETWORKING] Designed and implemented the **AWS network architecture** from the ground up, including VPCs, subnets, route tables, Network ACLs, security groups, and VPC endpoints.
- [ENGINEERING] Designed the Athlete Portal data-access architecture using **CDN-based delivery** and **API Gateway** endpoints backed by **Amazon Aurora**, optimizing data retrieval and application performance.
- [SECURITY] Established the complete **AWS Control Tower** foundation and cloud governance setup using AWS Config and SCPs, creating the baseline AWS environment required for secure and scalable application hosting.
- [DEVSECOPS] Designed and implemented the GitHub organization's **SCM and DevSecOps** practices from the ground up, establishing source-control standards, branching strategies, CI/CD practices, deployment workflows, and engineering best practices.
- [DEPLOY] Built the platform with a **production-first cloud architecture**, covering application hosting, database integration, deployment automation, cloud governance, and software delivery practices from development through production.

## Cloud and DevOps Engineer | Avasoft
- when: May 2025 – Apr 2026
- where: Chennai, India

### AWS Enterprise & Platform Standardization
- domain: Retail
- stack: AWS, Amazon EKS, Lambda, Argo Cron Workflows, ETL, CI/CD, Container, Docker, DevOps, Terraform

- [ARGO] Architected and deployed **Argo Cron Workflows on Amazon EKS** to eliminate always-on EC2 instances, enabling on-demand compute for the data engineering team to run Argo Cron ETL jobs and reducing infrastructure costs.
- [ENGINEERING] Engineered a cost-optimized AWS architecture to reduce **AWS data transfer costs** by keeping traffic from AWS to **Salesforce** within the AWS network, while maintaining customer data security and compliance requirements.
- [COLLABORATION] Collaborated with data engineers and stakeholders to gather requirements and design Argo Cron Workflows for scheduled and automated ETL processing.
- [CI/CD & DEVSECOPS] Implemented **GitHub Actions** workflows to securely build and publish Docker images to **Amazon ECR** with DevSecOps practices and to automate Git based Argo Cron Workflow deployments, eliminating manual deployment steps and reducing click-ops.
- [AWS LAMBDA] Owned the **end-to-end modernization** of approximately **600 AWS Lambda functions** from Node.js 20.x to 24.x, covering runtime compatibility assessments, code and configuration updates, testing, deployment planning, and **production rollout**, ensuring consistent runtime standardization, application stability, and operational reliability across environments.
- [DEVOPS SUPPORT] Supported multiple development teams by **handling DevOps tickets**, provisioning AWS infrastructure, troubleshooting deployment and environment issues, and resolving CI/CD pipeline blockers to maintain uninterrupted developer workflows.

### AWS Observability Migration & Standardization
- domain: Retail
- stack: AWS, Amazon EKS, Grafana OSS, AWS OpenSearch, Amazon Kinesis, Logz.io, Kiro AI, GitSync, Terraform, DevOps, Cost Optimization, Automation, CI/CD

- [OBSERVABILITY & COST] Designed and deployed a self-hosted open-source **Grafana observability platform on Amazon EKS**, reducing observability costs by approximately **$250K annually** by migrating from Logz.io.
- [ENGINEERING] Centralized log ingestion for **1,200+ AWS Lambda functions** and **50+ AWS Batch and Amazon ECS workloads** using Amazon Kinesis, routing logs from Logz.io to Grafana OSS with OpenSearch datasource.
- [AI AGENTS] Developed a custom **Kiro AI agent** that automated the migration of 150+ dashboards and 300+ alerts from Logz.io to self-hosted Grafana, significantly reducing manual migration effort.
- [GITOPS] Implemented a GitOps-based **GitSync** to manage version-controlled production Grafana dashboards in a centralized Git repository for multiple domain services.
- [COST] Owned **AWS infrastructure cost optimization initiatives** by right-sizing underutilized instances, identifying and removing idle resources, optimizing EBS volume types and provisioned capacity based on workload utilization, and cleaning up unattached volumes to reduce unnecessary compute and storage expenditure.
- [AUTOMATION] **Automated AWS cost optimization** through a scheduled Lambda-based cleanup solution using EventBridge and SNS to identify and delete outdated manual RDS and Aurora snapshots based on retention policies, reducing unnecessary backup storage costs and providing automated email notifications and deletion reports.

### AWS Enterprise SCM Migration & Standardization
- domain: Retail
- stack: GitLab, GitHub, GitHub Actions, Terraform, AWS, Amazon EKS, GitHub ARC, DevOps, CI/CD, ServiceNow

- [SCM] Analysed and migrated **2,100+ projects** from GitLab to GitHub and established standardized multi-environment deployment workflows across Development, QA, UAT, and Production, with approval gates and code quality controls.
- [AWS] Deployed and managed self-hosted **GitHub Actions Runner Controller (ARC)** on Amazon EKS, implementing autoscaling to handle peak CI/CD workloads and replacing GitLab EC2-based runners, achieving **80% infrastructure cost reduction** while improving runner scalability, reducing job wait times, and maintaining reliable enterprise-wide runner operations.
- [CI/CD & DEVSECOPS] Built centralized **GitHub Actions CI/CD pipelines** integrating **Snyk and Checkov** for dependency vulnerability scanning, IaC security analysis, and compliance checks, for deployments to **AWS** and **ServiceNow**, automated quality gates, and environment-specific deployment approvals.
- [CI/CD]	Optimized CI/CD pipeline execution time from **15 to 3 mins** and while **owning CI/CD workflow onboarding, pipeline configuration, and end-to-end production deployment execution and support** to development teams, enabling standardized release processes, troubleshooting deployment issues, and improving deployment reliability across environments.


## Python Developer – Intern | Stellar Innovations
- when: Aug 2024 – Nov 2024
- where: Bangalore, India

### AWS Implementation
- domain: Healthcare
- stack: Python, AWS S3, AWS EC2, MySQL, Linux

- [ETL] Engineered ETL pipelines to extract data from open-source databases and upload it to **AWS S3**.
- [AWS] Orchestrated data processing tasks on **AWS EC2** using Python scripts in a Linux environment.
- [DATA] Integrated and cleaned data from multiple sources in **MySQL** databases to ensure high data quality.
- [COLLABORATION] Collaborated with back-end developers and other stakeholders to provide essential database support.

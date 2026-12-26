# Work Log

<!-- Edit this file to update the Work log section. See content/USAGE.md for the format. -->
<!-- Roles and projects appear on the site in the same order as in this file. -->

<!-- Project state: "- status: running" shows a green Running dot, "- status: completed" shows Completed.
     Without a status line, projects under a role with "- badge: current" show Running, all others Completed. -->

<!-- Section header. {roles} and {projects} are replaced with the counts. -->
- title: Work log
- command: git log --graph
- intro: {roles} · {projects}. Open a project to see what I did.

## Cloud and Platform Engineer | zeb (An Avasoft Company)
- when: May 2026 – Present
- where: Chennai, India
- badge: current
- branch: zeb

### AWS Enterprise Grafana and OTEL Implementation
- domain: Retail
- status: running
- stack: AWS, Amazon EKS, OpenTelemetry, Grafana OSS, Grafana Alloy, Grafana Loki, Grafana Mimir, Grafana Alloy Proxy, Terraform, YACE, Prometheus, DevOps, CI/CD, Reliability Operations

- [OBSERVABILITY] Designed and deployed a centralized **OpenTelemetry observability architecture** using **Grafana Alloy** instances across existing workload AWS EKS clusters and an Alloy Proxy in a centralized AWS observability account to consolidate log ingestion from multiple AWS accounts.
- [GRAFANA] Upgrade and maintain **Grafana Loki** and **Prometheus** for centralized log storage and metrics collection, and modernize **Grafana Mimir from Classic to Ingestion Storage architecture**, leveraging Confluent Kafka topics for scalable metric ingestion and storage, with **YACE** scraping AWS metrics.
- [PRODUCTION SUPPORT] Create centralized **Grafana dashboards** to monitor and visualize AWS infrastructure metrics across Lambda, ECS, RDS, and API Gateway, supporting production operations through **GitSync-based GitOps**.
- [COLLABORATION] Collaborate with **cross-functional engineering teams on Grafana and OpenTelemetry adoption**, providing technical guidance and mentoring on observability architecture, configuration, and operational best practices.

### AWS Enterprise Cloud Modernization
- domain: Finance
- status: completed
- stack: AWS, AWS Control Tower, AWS Organizations, AWS Config, AWS IAM Identity Center (SSO), Service Control Policies (SCPs), Amazon ECS, Amazon ECR, Amazon Aurora, Amazon ElastiCache for Redis, AWS Lambda, Amazon EFS, AWS WAF, Amazon CloudFront, AWS DataSync, GitHub Actions, Terraform, DevOps, CI/CD

- [WAFR Migration] Conducted a **Well-Architected Framework Review (WAFR)** to assess the existing AWS environment and **migrated the sandbox environment from the legacy AWS account to a newly established account**, separating Production and Non-Production environments and provisioning the required infrastructure, including ECS, Aurora, ElastiCache for Redis, Lambda, EFS, AWS WAF, and CloudFront, using **modular Terraform**.
- [AWS NETWORKING] Designed the **AWS network architecture** from the ground up, including VPCs, subnets, route tables, Network ACLs, security groups, and VPC endpoints, and established secure VPC peering across AWS accounts and with **MongoDB Atlas**.
- [DATA] Migrated **70 TB of EFS data** from the legacy AWS account to the new account using **AWS DataSync**, and migrated **25 Amazon ECR repositories**, including all container images, between AWS accounts using automated migration workflows.
- [SCM] Migrated **30 AWS CodeCommit repositories to GitHub** using automated migration workflows and migrated **10 Jenkins CI/CD pipelines** to GitHub Actions, improving source control and CI/CD standardization.

### AWS Enterprise Cloud Implementation
- domain: Education
- status: completed
- stack: AWS, ECS, Lambda, Aurora, CDN, API Gateway, AWS Control Tower, AWS Config, SCPs, AWS IAM Identity Center (SSO), DevSecOps, Blue/Green Deployment, Terraform, DevOps, CI/CD

- [ENGINEERING] Designed and implemented a production-ready **cloud-native AWS platform** from the ground up for a university athletics product, modernizing a local environment hosting MySQL databases and two applications (**Public** and **Internal**), while establishing **SCM and DevSecOps** practices from the ground up and CI/CD deployment setup.
- [AWS] Architected and deployed both applications on **Amazon ECS** using **Blue/Green deployments** and **Lambda** alongside with Aurora, API Gateway and a CDN via **modular Terraform**, enabling controlled releases, and production-ready application delivery.
- [AWS NETWORKING] Designed and implemented the **AWS network architecture** from the ground up, including VPCs, subnets, route tables, Network ACLs, security groups, and VPC endpoints across the Production and Non-Production environments.
- [SECURITY] Established the complete **AWS Control Tower** foundation and cloud governance setup using AWS Config and SCPs, configuring **AWS IAM Identity Center (SSO)** with least-privilege access through role-based permission sets.

## Cloud and DevOps Engineer | Avasoft
- when: May 2025 – Apr 2026
- where: Chennai, India

### AWS Enterprise & Platform Standardization
- domain: Retail
- stack: AWS, Amazon EKS, Lambda, Amazon ECS, API Gateway, SQS, Argo Cron Workflows, GitHub Actions, ETL, CI/CD, Container, Docker, DevOps, Terraform

- [ARGO] Architected, deployed, and maintained **ArgoCD and Argo Cron Workflows on Amazon EKS**, eliminating always-on EC2 instances through on-demand compute for scheduled ETL jobs, reducing infrastructure costs, and **implementing GitOps practices from the ground up across the enterprise**.
- [CI/CD] Implemented **CI/CD pipelines using GitHub Actions** to automate Git-based Argo Cron Workflow deployments on **Amazon EKS** and application deployments to **AWS Lambda and Amazon ECS**, reducing manual deployment steps and click-ops.
- [AWS LAMBDA] Modernized approximately **600 AWS Lambda functions** from Node.js 20.x to 24.x, validating runtime compatibility, updating configurations, and coordinating **production deployments** to ensure consistent runtime versions and application reliability.
- [DEVOPS SUPPORT] Supported multiple development teams by **handling DevOps tickets**, provisioning AWS infrastructure (ECS, Lambda, API Gateway, SQS, Networking), troubleshooting deployment and environment issues, and resolving CI/CD pipeline blockers to ensure smooth development and production deployments.

### AWS Enterprise Observability Migration & Standardization
- domain: Retail
- stack: AWS, Amazon EKS, Grafana OSS, AWS OpenSearch, Amazon Kinesis, Logz.io, AWS Lambda, AWS Batch, Amazon ECS, Amazon EventBridge, Amazon SNS, Kiro AI, GitSync, Terraform, DevOps, Cost Optimization, Automation, CI/CD

- [OBSERVABILITY & COST] Designed and deployed a self-hosted open-source **Grafana observability platform on Amazon EKS**, reducing observability costs by approximately **$250K annually** by migrating from Logz.io.
- [ENGINEERING] Centralized log ingestion for **1,200+ AWS Lambda functions** and **50+ AWS Batch and Amazon ECS workloads** using Amazon Kinesis, rerouting log data from Logz.io to Grafana OSS with OpenSearch as the data source, while automating the migration of **150+ dashboards and 300+ alerts** to self-hosted Grafana, significantly reducing manual effort.
- [COST] Owned **AWS infrastructure cost optimization initiatives** by right-sizing underutilized instances, identifying and removing idle resources, optimizing EBS volume types and provisioned capacity based on workload utilization, and cleaning up unattached volumes to reduce unnecessary compute and storage expenditure.
- [AUTOMATION] **Automated AWS cost optimization** through a scheduled Lambda-based cleanup solution using EventBridge and SNS to identify and delete outdated manual RDS and Aurora snapshots based on retention policies, reducing backup storage costs and providing automated email notifications and deletion reports.

### AWS Enterprise SCM Migration & Standardization
- domain: Retail
- stack: GitLab, GitHub, GitHub Actions, GitHub ARC, Snyk, Checkov, Terraform, AWS, Amazon EKS, DevOps, CI/CD, ServiceNow

- [SCM] Analyzed and migrated **2,100+ projects** from GitLab to GitHub and established standardized multi-environment deployment workflows across Development, QA, UAT, and Production, with approval gates and code quality controls.
- [AWS] Deployed and managed self-hosted **GitHub Actions Runner Controller (ARC)** on Amazon EKS, implementing autoscaling to handle peak CI/CD workloads and replacing GitLab EC2-based runners, achieving **80% infrastructure cost savings** while improving runner scalability, reducing job wait times, and maintaining reliable enterprise-wide runner operations.
- [CI/CD & DEVSECOPS] Built centralized **GitHub Actions CI/CD pipelines** integrating **Snyk and Checkov** for dependency vulnerability scanning, IaC security analysis, and compliance checks for deployments to **AWS** and **ServiceNow** while automating quality gates, and environment-specific deployment approvals.
- [CI/CD] Optimized CI/CD pipeline execution time from **15 to 3 minutes** and while **owning CI/CD workflow setups, pipeline configuration, and end-to-end production deployment execution and support** to development teams, enabling standardized release processes, troubleshooting deployment issues, and improving deployment reliability across environments.

## Python Developer – Intern | Stellar Innovations
- when: Aug 2024 – Nov 2024
- where: Bangalore, India

### AWS Implementation
- domain: Healthcare
- stack: Python, AWS S3, AWS EC2, MySQL, Linux

- [ETL] Engineered ETL pipelines to extract data from open-source databases, transform and upload it to **AWS S3**.
- [AWS] Orchestrated data processing tasks on **AWS EC2** using Python scripts in a Linux environment.
- [COLLABORATION] Collaborated with back-end developers and other stakeholders to provide essential database support.

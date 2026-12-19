/* Skill name → icon. AWS services use the official AWS Architecture Icons (assets/icons/aws),
   other tools use Simple Icons brand marks (assets/icons/brand). Anything without an icon gets a
   lettered tile, so a new skill in content/stack.md always shows up, icon or not. */
(function () {
  "use strict";

  const AWS = "assets/icons/aws/", BRAND = "assets/icons/brand/";
  // Keys are normalised names: lower case, letters and digits only, with any "(…)" part and a leading
  // "amazon " / "aws " removed. So "Amazon EKS", "EKS" and "AWS EKS" all find "eks".
  const MAP = {
    aws: AWS + "aws.svg", eks: AWS + "eks.svg", ecs: AWS + "ecs.svg", s3: AWS + "s3.svg", lambda: AWS + "lambda.svg",
    ec2: AWS + "ec2.svg", rds: AWS + "rds.svg", opensearch: AWS + "opensearch.svg", elasticsearch: BRAND + "elasticsearch.svg",
    networking: AWS + "networking.svg", network: AWS + "networking.svg", containers: AWS + "containers.svg", container: AWS + "containers.svg",
    batch: AWS + "batch.svg", aurora: AWS + "aurora.svg", efs: AWS + "efs.svg", datasync: AWS + "datasync.svg",
    kinesis: AWS + "kinesis.svg", firehose: AWS + "firehose.svg", datafirehose: AWS + "firehose.svg", cloudfront: AWS + "cloudfront.svg",
    eventbridge: AWS + "eventbridge.svg", vpc: AWS + "vpc.svg", apigateway: AWS + "apigateway.svg", ecr: AWS + "ecr.svg",
    iamidentitycenter: AWS + "iamidentitycenter.svg", controltower: AWS + "controltower.svg", organizations: AWS + "organizations.svg",
    scps: AWS + "organizations.svg", servicecontrolpolicies: AWS + "organizations.svg", config: AWS + "config.svg", waf: AWS + "waf.svg",
    codecommit: AWS + "codecommit.svg", elasticache: AWS + "elasticache.svg", elasticacheforredis: AWS + "elasticache.svg",
    cloudwatch: AWS + "cloudwatch.svg", yace: AWS + "cloudwatch.svg", sns: AWS + "sns.svg", ebs: AWS + "ebs.svg",
    docker: BRAND + "docker.svg", gcp: BRAND + "googlecloud.svg", googlecloud: BRAND + "googlecloud.svg", cloudrun: BRAND + "cloudrun.svg",
    terraform: BRAND + "terraform.svg", grafana: BRAND + "grafana.svg", grafanaoss: BRAND + "grafana.svg", grafanaloki: BRAND + "grafanaloki.svg", loki: BRAND + "grafanaloki.svg",
    grafanamimir: BRAND + "mimir.png", mimir: BRAND + "mimir.png", grafanaalloy: BRAND + "alloy.svg", alloy: BRAND + "alloy.svg", grafanaalloyproxy: BRAND + "alloy.svg",
    grafanatempo: BRAND + "tempo.png", tempo: BRAND + "tempo.png", grafanagitsync: BRAND + "grafana.svg", gitsync: BRAND + "grafana.svg",
    opentelemetry: BRAND + "opentelemetry.svg", otel: BRAND + "opentelemetry.svg", prometheus: BRAND + "prometheus.svg",
    argo: BRAND + "argo.svg", argocd: BRAND + "argocd.svg", argocronworkflow: BRAND + "argo.svg", argocronworkflows: BRAND + "argo.svg",
    gitlab: BRAND + "gitlab.svg", github: BRAND + "github.svg", githubactions: BRAND + "githubactions.svg",
    actionrunnercontroller: BRAND + "githubactions.svg", githubarc: BRAND + "githubactions.svg", jfrog: BRAND + "jfrog.svg",
    nexus: BRAND + "nexus.svg", servicenow: BRAND + "servicenow.svg", kiro: BRAND + "kiro.svg", kiroai: BRAND + "kiro.svg", codexagents: BRAND + "codex.svg", codex: BRAND + "codex.svg", githubcopilot: BRAND + "githubcopilot.svg", claude: BRAND + "claude.svg", claudecode: BRAND + "claude.svg",
    shellscripting: BRAND + "gnubash.svg", bash: BRAND + "gnubash.svg", python: BRAND + "python.svg", mysql: BRAND + "mysql.svg",
    linux: BRAND + "linux.svg", kubernetes: BRAND + "kubernetes.svg",
    jira: BRAND + "jira.svg", confluence: BRAND + "confluence.svg"
  };
  // Tools with no published icon in either set get a lettered tile in a fitting colour.
  const TILES = {
    logzio: ["Lz", "#0a8fdc"]
  };

  const norm = name => name.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/^(amazon|aws)\s+(?=\S)/, "").replace(/[^a-z0-9]/g, "");
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Icons set in content/stack.md ("- Name | path/to/icon.svg") take priority over the built-in map.
  const EXTRA = {};
  const lookup = name => EXTRA[norm(name)] || MAP[norm(name)];

  // HTML for one icon. `strict` = return "" when there is no real icon (used for tech-stack chips).
  function icon(name, { strict = false } = {}) {
    const k = norm(name), src = lookup(name);
    if (src) return `<img class="ico${src.startsWith(BRAND) ? " ico-brand" : ""}" src="${src}" alt="" loading="lazy" decoding="async" />`;
    if (strict) return "";
    const [txt, bg] = TILES[k] || [name.replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase() || "?", "#545b64"];
    return `<span class="ico ico-tile" style="background:${bg}" aria-hidden="true">${esc(txt)}</span>`;
  }

  window.SkillIcon = {
    icon, has: name => !!lookup(name), src: name => lookup(name) || null,
    add: map => Object.entries(map || {}).forEach(([name, src]) => { if (/^(assets\/|https:\/\/)/.test(src)) EXTRA[norm(name)] = src; })
  };
})();

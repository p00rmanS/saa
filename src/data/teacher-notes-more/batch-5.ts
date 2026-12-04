import type { TeacherNotes } from "@/lib/types";
import { t } from "./helper";

// Monitoring, migration, resilience and cost
export const batch5: Record<string, TeacherNotes> = {
  "aws-xray": t(
    "Logs tell you what one service did. A trace follows one request through all of them, so you can see which hop is slow or failing.",
    "Sinasabi ng logs ang ginawa ng isang service. Sinusundan ng trace ang isang request sa lahat ng service kaya kita kung aling hakbang ang mabagal o pumapalya.",
    "Find latency across microservices points to X-Ray.",
    "AWS has been steering instrumentation toward OpenTelemetry, so expect to see that name alongside X-Ray."),
  "aws-trusted-advisor": t(
    "Think of an automated reviewer that walks your account with a checklist: cost, security, performance, resilience, operations and quotas. How many checks you get depends on your support plan.",
    "Isipin ang automated na reviewer na umiikot sa account mo na may checklist: cost, security, performance, resilience, operations at quotas. Nakadepende sa support plan kung ilang checks.",
    "Best-practice recommendations across the account point to Trusted Advisor.",
    "Idle resources and approaching service limits are typical findings."),
  "aws-compute-optimizer": t(
    "Compute Optimizer looks at how hard your resources actually worked and suggests a better size or type. It recommends and you decide.",
    "Tinitingnan ng Compute Optimizer kung gaano talaga nagtrabaho ang resources mo at nagmumungkahi ng mas bagay na size o type. Mungkahi lang, ikaw ang magpapasya.",
    "Right-sizing based on utilisation history points to Compute Optimizer.",
    "Memory metrics for EC2 improve recommendations and need the CloudWatch agent."),
  "aws-snow-family": t(
    "When the network would take weeks, ship the data in a box. Know the idea for the exam, and note that AWS has closed Snow Edge devices to new customers, so real projects may use DataSync or other options.",
    "Kapag aabutin ng ilang linggo sa network, ipadala sa kahon ang data. Alamin ang konsepto para sa exam, at tandaang sarado na sa bagong customer ang Snow Edge devices kaya DataSync o iba pa ang maaaring gamit sa totoong proyekto.",
    "Calculate transfer time from data size and bandwidth before choosing.",
    "Limited bandwidth plus huge data is the classic Snow phrase."),
  "aws-transfer-family": t(
    "Partners keep using their file transfer clients while the files land in S3 or EFS. You no longer run the transfer server yourself.",
    "Tuloy ang partners sa dati nilang file transfer client habang napupunta ang files sa S3 o EFS. Hindi ka na magpapatakbo ng transfer server.",
    "SFTP, FTPS or FTP into S3 points to Transfer Family.",
    "Bulk migration from NFS or SMB is DataSync."),
  "aws-application-migration-service": t(
    "This is lift and shift done safely. An agent replicates the server continuously, you test copies in AWS, then cut over with a short outage.",
    "Ligtas na lift and shift ito. Tuloy-tuloy na kinokopya ng agent ang server, susubukan mo ang kopya sa AWS, saka mag-cut over na maikli ang downtime.",
    "Rehost servers with minimal downtime points to Application Migration Service.",
    "Databases moving between engines use DMS."),
  "aws-auto-scaling": t(
    "It is one place to set scaling plans across several services. The idea behind each is the same: pick a metric, set a target and let capacity follow.",
    "Iisang lugar ito para sa scaling plans sa ilang services. Iisa ang ideya: pumili ng metric, magtakda ng target at hayaang sumunod ang capacity.",
    "DynamoDB, Aurora replicas and ECS services can all scale automatically.",
    "EC2 fleets are managed by Auto Scaling groups."),
  "fault-tolerance": t(
    "High availability accepts a short wobble. Fault tolerance accepts none, which means spare capacity already running and no waiting for a failover.",
    "Tinatanggap ng high availability ang maikling pag-alog. Walang tinatanggap ang fault tolerance, kaya may reserbang tumatakbo na at walang hinihintay na failover.",
    "Zero downtime on a component failure points to fault tolerant design.",
    "It costs more, so choose it only when the requirement demands it."),
  "aws-cost-thinking": t(
    "Walk through the same questions for every design: can it be switched off, scaled down, committed, made interruptible or moved to a cheaper tier. The first yes is usually your saving.",
    "Daanan ang parehong tanong sa bawat disenyo: puwede bang patayin, liitan, i-commit, gawing interruptible o ilipat sa mas murang tier. Ang unang oo ang karaniwang tipid.",
    "Cheapest is only right if it still meets the stated requirements.",
    "Idle resources are the easiest saving."),
  "aws-budgets": t(
    "Set the line before you cross it. Budgets watches cost, usage or commitment coverage and warns you, and budget actions can apply a response automatically.",
    "Itakda ang guhit bago mo malampasan. Binabantayan ng Budgets ang cost, usage o commitment coverage at nagbababala, at puwedeng awtomatikong tumugon ang budget actions.",
    "Alert on forecasted overspend points to Budgets.",
    "Unusual spend without a fixed threshold points to Cost Anomaly Detection."),
  "aws-cost-explorer": t(
    "Cost Explorer is for questions about the past and the near future. Group and filter until you find which service, account or tag is driving the bill.",
    "Para sa tanong tungkol sa nakaraan at malapit na hinaharap ang Cost Explorer. Mag-group at mag-filter hanggang makita kung aling service, account o tag ang nagpapalaki ng bill.",
    "Visualise trends and forecast points to Cost Explorer.",
    "It also gives Savings Plans and Reserved Instance recommendations."),
  "aws-cost-and-usage-report": t(
    "This is the raw ledger, line by line. Deliver it to S3 and query it with Athena when summaries are not detailed enough. AWS now delivers it through Data Exports.",
    "Ito ang detalyadong ledger, linya por linya. Ipadala sa S3 at i-query gamit ang Athena kapag kulang ang buod. Data Exports na ang paraan ng AWS ng paghahatid nito.",
    "Most granular billing data points to the Cost and Usage Report.",
    "It is data, not a dashboard."),
  "aws-elastic-disaster-recovery": t(
    "Your servers are mirrored continuously into low-cost staging storage. Only during a drill or disaster do full instances start, so you pay little while waiting.",
    "Tuloy-tuloy na kinokopya ang servers mo sa murang staging storage. Sa drill o disaster lang nagsisimula ang buong instance kaya mura habang naghihintay.",
    "Low RPO and RTO for servers without a full standby points to Elastic Disaster Recovery.",
    "Run drills regularly to prove recovery works."),
  "cloudwatch-metrics-alarms-logs": t(
    "Metrics are numbers over time, logs are the story, and alarms are the reaction. Remember that EC2 does not report memory or disk space unless you install the agent.",
    "Ang metrics ay numero sa paglipas ng oras, logs ang kuwento, at alarms ang reaksyon. Tandaang hindi nire-report ng EC2 ang memory o disk space kung walang agent.",
    "Memory utilisation requires the CloudWatch agent.",
    "A metric filter turns log patterns into alarms."),
  "aws-proton": t(
    "Treat this as retired. Proton let platform teams publish templates for developers, and AWS ended support in October 2026. Today think of CloudFormation, CDK or Service Catalog.",
    "Ituring na retirado na. Pinapayagan dati ng Proton ang platform teams na mag-publish ng templates sa developers, at tinapos ng AWS ang suporta noong October 2026. Ngayon, CloudFormation, CDK o Service Catalog ang isipin.",
    "Recognise it only in older material.",
    "Self-service approved products point to Service Catalog."),
  "aws-application-discovery-service": t(
    "You cannot plan a move for servers you do not know about. Discovery collects inventory, usage and dependencies. AWS closed it to new customers in November 2025 and points them to AWS Transform.",
    "Hindi mo mapaplano ang lipat ng servers na hindi mo kilala. Kinokolekta ng discovery ang inventory, gamit at dependencies. Sarado na ito sa bagong customer mula November 2025 at AWS Transform ang itinuturo.",
    "Dependency mapping before migration is the classic phrase.",
    "Exam questions written earlier may still expect this service."),
  "aws-migration-hub": t(
    "Learn the strategies more than the screen: rehost, replatform, repurchase, refactor, relocate, retain and retire. Migration Hub tracked progress, and AWS closed it to new customers in November 2025.",
    "Mas aralin ang strategies kaysa sa screen: rehost, replatform, repurchase, refactor, relocate, retain at retire. Sinusubaybayan dati ng Migration Hub ang progreso, at sarado na ito sa bagong customer mula November 2025.",
    "Move unchanged is rehost. Small optimisations are replatform.",
    "Redesign as cloud native is refactor."),
  "scaling-statelessness-multi-tier": t(
    "Scaling up has a ceiling and needs a restart. Scaling out keeps going, but only if servers are interchangeable, which means state lives elsewhere.",
    "May hangganan at kailangan ng restart ang scale up. Tuloy-tuloy ang scale out, pero kung magkakapalit lang ang servers, ibig sabihin nasa labas ang state.",
    "Prefer horizontal scaling behind a load balancer.",
    "Each tier should be able to scale on its own metric."),
  "microservices-event-driven-resilience-patterns": t(
    "Assume every call can fail. Set timeouts, retry with backoff and jitter, make repeated work harmless and put queues where one side may be slower.",
    "Ipagpalagay na puwedeng pumalya ang bawat tawag. Maglagay ng timeout, retry na may backoff at jitter, gawing ligtas ang pag-ulit at maglagay ng queue kung saan puwedeng bumagal ang isang panig.",
    "Idempotency protects against duplicate delivery.",
    "A dead-letter queue keeps bad messages from blocking good ones."),
  "cost-allocation-tags-consolidated-billing": t(
    "You cannot save what you cannot attribute. Tag consistently, activate the tags for billing and use consolidated billing to pool usage for better pricing.",
    "Hindi mo matitipid ang hindi mo matukoy kung kanino. Mag-tag nang pare-pareho, i-activate ang tags sa billing at gamitin ang consolidated billing para pagsamahin ang gamit.",
    "Tags must be activated as cost allocation tags before they appear in billing.",
    "Savings Plans and Reserved Instance discounts can be shared across accounts."),
  "data-transfer-cost-optimization": t(
    "Draw the arrows and mark which ones leave an AZ, a Region or AWS. Those arrows cost money. Shorten them, keep them private or cache them.",
    "Iguhit ang mga arrow at markahan ang lumalabas ng AZ, Region o AWS. May bayad ang mga iyon. Paikliin, gawing private o i-cache.",
    "A gateway endpoint avoids NAT processing charges for S3 and DynamoDB.",
    "CloudFront can lower egress cost for popular content."),
  "database-migration-homogeneous-heterogeneous": t(
    "Same engine means moving data. Different engine means first translating the schema and code, then moving data. Continuous replication keeps the outage short.",
    "Kapag parehong engine, data lang ang ililipat. Kapag magkaiba, isasalin muna ang schema at code bago ang data. Pinaiikli ng tuloy-tuloy na replication ang downtime.",
    "Oracle to PostgreSQL needs schema conversion.",
    "Native tools are often fine for same-engine moves."),
  "data-ingestion-transfer-sizing": t(
    "Convert to the same units first. Megabits per second is eight times smaller than megabytes. Then compare the transfer time with the deadline.",
    "Pag-isahin muna ang units. Walong beses ang liit ng megabit kumpara sa megabyte. Saka ikumpara ang oras ng transfer sa deadline.",
    "100 Mbps moves roughly 1 TB in about a day at full use.",
    "Account for realistic utilisation, not the line rate."),
  "availability-metrics-quotas-legacy-reliability": t(
    "Turn vague wishes into numbers. RTO is how long you may be down, RPO is how much data you may lose, and availability percentage is the yearly downtime budget.",
    "Gawing numero ang malabong hiling. RTO ay gaano katagal puwedeng down, RPO ay gaano karaming data ang puwedeng mawala, at availability percentage ang budget ng downtime kada taon.",
    "99.99 percent allows about 52 minutes of downtime a year.",
    "Check service quotas in the recovery Region too."),
  "cloudtrail-config-event-types": t(
    "Management events are changes to resources. Data events are actions on the data inside, such as reading objects, and they must be turned on. Config then judges the resulting state.",
    "Management events ay pagbabago sa resources. Data events ay aksyon sa data sa loob, gaya ng pagbasa ng object, at kailangang buksan. Saka hinuhusgahan ng Config ang resulta.",
    "Who read this S3 object requires data events.",
    "An organization trail covers all accounts."),
  "cloudformation-change-sets-drift-stacksets": t(
    "Preview before change, detect after change, repeat across accounts. Those are change sets, drift detection and StackSets.",
    "Silipin bago magbago, tukuyin pagkatapos, at ulitin sa maraming account. Iyan ang change sets, drift detection at StackSets.",
    "Protect stateful resources with a DeletionPolicy of Retain or Snapshot.",
    "Deploy to many accounts and Regions with StackSets."),
  "systems-manager-capabilities": t(
    "Group the tools by verb: connect with Session Manager, patch with Patch Manager, run with Run Command, automate with runbooks and store with Parameter Store.",
    "Igrupo ayon sa pandiwa: kumonekta gamit ang Session Manager, mag-patch gamit ang Patch Manager, magpatakbo gamit ang Run Command, mag-automate gamit ang runbooks, at mag-imbak sa Parameter Store.",
    "No bastion host and no open ports points to Session Manager.",
    "Scheduled maintenance uses maintenance windows."),
  "dr-implementation-patterns-on-aws": t(
    "For each strategy answer three things: how does data get there, what is already running and how does traffic move. Cost rises as the answers become more ready.",
    "Sa bawat strategy, sagutin: paano napupunta ang data, ano ang tumatakbo na, at paano lilipat ang traffic. Tumataas ang gastos habang mas handa ang sagot.",
    "Backup and restore is cheapest. Multi-site active-active is fastest.",
    "Pilot light keeps data live and compute off or minimal."),
  "cost-optimization-playbook-by-workload": t(
    "Work in order: remove waste, right-size, then commit, then re-architect. Committing before cleaning up locks the waste in.",
    "Sundin ang ayos: alisin ang aksaya, i-right-size, saka mag-commit, saka mag-rearchitect. Kapag nag-commit bago maglinis, nakakulong ang aksaya.",
    "Non-production environments can be scheduled off.",
    "gp3 is usually cheaper than gp2 for the same need."),
  "spot-reserved-capacity-strategies": t(
    "Spot is cheap because it can be taken back, so be flexible about type and zone. Commitments are cheap because you promise, so promise only your steady floor.",
    "Mura ang Spot dahil puwedeng bawiin, kaya maging flexible sa type at zone. Mura ang commitment dahil nangako ka, kaya steady floor lang ang ipangako.",
    "Handle the two-minute interruption notice.",
    "Capacity reservations guarantee capacity but do not discount by themselves."),
  "support-plans-trusted-advisor-health": t(
    "Match the support level to how fast you need help and whether you want proactive guidance. AWS restructured plan names in late 2025, so learn the idea and check the current names.",
    "Itugma ang support level sa bilis ng tulong na kailangan at kung gusto mo ng proactive na gabay. Binago ng AWS ang pangalan ng plans noong huling bahagi ng 2025, kaya aralin ang konsepto at tingnan ang kasalukuyang pangalan.",
    "Events affecting your resources appear in the AWS Health Dashboard.",
    "Older exam questions use the Developer, Business and Enterprise names."),
  "cloudwatch-observability-synthetics-rum-insights": t(
    "Look from both sides. Synthetics pretends to be a user on a schedule, RUM watches real users, Logs Insights searches what happened and Container Insights watches the containers.",
    "Tumingin mula sa magkabilang panig. Nagkukunwaring user ang Synthetics ayon sa schedule, pinapanood ng RUM ang totoong users, hinahanap ng Logs Insights ang nangyari, at binabantayan ng Container Insights ang containers.",
    "Test an endpoint before customers notice points to Synthetics canaries.",
    "Client-side page performance points to RUM."),
  "tagging-governance-tag-policies-resource-groups": t(
    "Decide the tags, standardise them, enforce them at creation and then use them. Skipping enforcement makes the other steps unreliable.",
    "Pagpasyahan ang tags, i-standardize, ipatupad sa paggawa pa lang, saka gamitin. Kapag walang pagpapatupad, hindi maaasahan ang ibang hakbang.",
    "Require tags at creation with SCP or IAM conditions on aws:RequestTag.",
    "Tag policies alone standardise but do not force every request to include a tag."),
  "performance-bottleneck-diagnosis-playbook": t(
    "Find the narrowest part of the pipe before widening anything. One metric usually points to it, and fixing a different layer changes nothing.",
    "Hanapin muna ang pinakamakitid na bahagi ng tubo bago magpalaki. Karaniwang may isang metric na nagtuturo, at walang mangyayari kung ibang layer ang aayusin.",
    "Falling CPU credit balance explains slow burstable instances.",
    "High read load with repeated queries calls for caching."),
};

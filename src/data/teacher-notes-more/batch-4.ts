import type { TeacherNotes } from "@/lib/types";
import { t } from "./helper";

// Integration, analytics and security
export const batch4: Record<string, TeacherNotes> = {
  "sns-sqs-fanout": t(
    "Publish once, deliver to many, and give each team its own queue. A slow or broken consumer then only backs up its own queue and nobody else notices.",
    "Isang publish, maraming tatanggap, at sariling queue ang bawat team. Kapag mabagal o sira ang isang consumer, sa queue lang niya naiipon at walang ibang apektado.",
    "Several independent processors of one event points to SNS plus SQS.",
    "Subscription filter policies deliver only the messages each queue wants.",
    "The queue policy must allow the topic to send messages."),
  "amazon-mq": t(
    "Amazon MQ exists so existing applications can keep their messaging protocol. If the app already speaks ActiveMQ or RabbitMQ, move it there. If you are building new, SQS and SNS are simpler.",
    "Nandiyan ang Amazon MQ para manatili ang messaging protocol ng dating apps. Kung ActiveMQ o RabbitMQ na ang gamit, doon ilipat. Kung bago ang ginagawa, mas simple ang SQS at SNS.",
    "Migrate without changing messaging code points to Amazon MQ.",
    "AMQP, MQTT, OpenWire, STOMP and JMS are the clues."),
  "amazon-appflow": t(
    "AppFlow is the no-code pipe between software-as-a-service products and AWS. You pick source, destination and schedule or trigger.",
    "Ang AppFlow ay no-code na tubo sa pagitan ng SaaS products at AWS. Pipili ka ng source, destination at schedule o trigger.",
    "Move Salesforce data to S3 without writing code points to AppFlow.",
    "Database migration is DMS, not AppFlow."),
  "amazon-data-firehose": t(
    "Firehose is a delivery truck. Data goes in, gets buffered, optionally transformed, and lands in the destination. Because it buffers, it is near real time rather than instant.",
    "Delivery truck ang Firehose. Pumapasok ang data, ibina-buffer, puwedeng i-transform, at dumarating sa destination. Dahil may buffer, near real time ito at hindi agad-agad.",
    "Load streaming data into S3 or Redshift with least effort points to Firehose.",
    "Replay or multiple custom consumers points to Kinesis Data Streams."),
  "amazon-emr": t(
    "EMR is for teams that already think in Spark and Hadoop. You get managed clusters or serverless options, and Spot capacity makes large temporary jobs affordable.",
    "Para sa team na Spark at Hadoop na ang isip ang EMR. May managed clusters o serverless, at pinamumura ng Spot ang malalaking pansamantalang jobs.",
    "Existing Spark or Hadoop code points to EMR.",
    "Put Spot on task nodes, which hold no HDFS data."),
  "aws-lake-formation": t(
    "S3 permissions alone get clumsy when many people need different columns and tables. Lake Formation gives one place to grant fine-grained access to the lake.",
    "Nagiging magulo ang S3 permissions lang kapag maraming tao ang may iba-ibang column at table na kailangan. Isang lugar ang Lake Formation para sa pinong access sa lake.",
    "Column-level or row-level access on a data lake points to Lake Formation.",
    "It builds on the Glue Data Catalog."),
  "amazon-opensearch-service": t(
    "Reach for OpenSearch when users type words to find things, or operators need to explore logs interactively. It is a search index, not your system of record.",
    "OpenSearch kapag nagta-type ng salita ang users para maghanap, o kailangang suyurin ang logs nang interactive. Search index ito, hindi pangunahing talaan.",
    "Full-text search points to OpenSearch.",
    "Keep the source of truth in a database and feed the index from it."),
  "amazon-msk": t(
    "MSK is managed Apache Kafka. The deciding factor is the existing ecosystem: if the team has Kafka producers and consumers, keep Kafka. Otherwise Kinesis is usually less work.",
    "Managed Apache Kafka ang MSK. Ang pambasag ng tabla ay ang dating ecosystem: kung may Kafka producers at consumers na, manatili sa Kafka. Kung wala, mas magaan karaniwan ang Kinesis.",
    "Migrating Kafka with minimal code change points to MSK.",
    "MSK Serverless removes capacity planning."),
  "amazon-quicksight": t(
    "QuickSight turns data into dashboards that business users open in a browser. It reads from sources such as Athena, Redshift and RDS and can cache data in memory with SPICE.",
    "Ginagawang dashboard ng QuickSight ang data na binubuksan ng business users sa browser. Nagbabasa sa Athena, Redshift at RDS at puwedeng mag-cache sa memory gamit ang SPICE.",
    "Business intelligence dashboards point to QuickSight.",
    "Operational metrics and alarms belong in CloudWatch."),
  "aws-data-exchange": t(
    "This is a marketplace for datasets. You subscribe to a provider and the data arrives in your account without building a transfer process.",
    "Pamilihan ito ng datasets. Magsu-subscribe ka sa provider at darating ang data sa account mo nang hindi gumagawa ng transfer process.",
    "Subscribe to third-party data points to Data Exchange.",
    "Sharing your own AWS resources across accounts is RAM."),
  "aws-security-hub": t(
    "Security Hub is the single inbox for findings. It does not replace the detectors. It collects, scores and checks them against standards so you know what to fix first.",
    "Iisang inbox ng findings ang Security Hub. Hindi nito pinapalitan ang detectors. Tinitipon, niraranggo at ikinukumpara sa standards para alam mo ang uunahin.",
    "Central view of findings across accounts points to Security Hub.",
    "Automate remediation through EventBridge."),
  "aws-network-firewall-and-firewall-manager": t(
    "Separate the two names. Network Firewall inspects traffic inside your VPC design. Firewall Manager is the administrator that pushes rules to many accounts.",
    "Paghiwalayin ang dalawa. Nag-iinspeksyon ng traffic sa VPC ang Network Firewall. Tagapamahala ang Firewall Manager na nagpapakalat ng rules sa maraming account.",
    "Domain filtering and intrusion prevention for VPC traffic points to Network Firewall.",
    "Apply WAF rules to every account in an organization with Firewall Manager."),
  "amazon-detective": t(
    "GuardDuty says something looks wrong. Detective helps you answer how it happened and what else it touched, using linked data and graphs.",
    "Sinasabi ng GuardDuty na may mali. Tinutulungan ka ng Detective na sagutin kung paano nangyari at ano pa ang nadamay, gamit ang magkakaugnay na data at graphs.",
    "Investigate root cause of a finding points to Detective.",
    "Detect first with GuardDuty, then investigate with Detective."),
  "aws-cloudhsm": t(
    "CloudHSM gives you your own hardware security module, so only you control the keys. That control also means you carry more responsibility, including not losing credentials.",
    "Sariling hardware security module ang CloudHSM kaya ikaw lang ang may kontrol sa keys. Mas malaki rin ang responsibilidad mo, kasama ang hindi pagkawala ng credentials.",
    "Single-tenant HSM under your sole control points to CloudHSM.",
    "Run at least two HSMs in different AZs for availability."),
  "aws-directory-service": t(
    "Choose by where the users live. Keep them on premises and pass requests through with AD Connector, or run a real Microsoft AD in AWS with AWS Managed Microsoft AD.",
    "Pumili ayon sa kinaroroonan ng users. Panatilihin sa on-premises at ipasa ang requests gamit ang AD Connector, o magpatakbo ng totoong Microsoft AD sa AWS gamit ang AWS Managed Microsoft AD.",
    "Proxy to existing AD without storing users in AWS points to AD Connector.",
    "Trust relationships with on-premises AD point to AWS Managed Microsoft AD."),
  "aws-resource-access-manager": t(
    "RAM lets one account own a resource and others use it. That avoids copies, extra cost and a web of peering.",
    "Pinapayagan ng RAM na isang account ang may-ari at iba ang gagamit. Iwas kopya, dagdag gastos at gusot na peering.",
    "Share subnets or a Transit Gateway across accounts points to RAM.",
    "Temporary identity access to another account is an IAM role instead."),
  "aws-artifact": t(
    "Artifact is where you fetch paperwork about AWS: audit reports and agreements. It proves AWS side compliance, not yours.",
    "Sa Artifact kinukuha ang papeles tungkol sa AWS: audit reports at agreements. Patunay ito ng compliance sa panig ng AWS, hindi sa iyo.",
    "Download SOC or PCI reports points to Artifact.",
    "Collecting evidence about your own account is Audit Manager."),
  "kinesis-data-streams-vs-firehose": t(
    "One question settles it. Do you need to read the data yourself, possibly more than once? Then Data Streams. Do you only need it delivered somewhere? Then Firehose.",
    "Isang tanong ang sagot. Kailangan mo bang basahin mismo, baka higit pa sa isang beses? Data Streams. Ihatid lang sa isang lugar? Firehose.",
    "Replay and ordering per partition key mean Data Streams.",
    "No code delivery with buffering means Firehose."),
  "sqs-fifo-dlq-visibility": t(
    "While a consumer works, the message is hidden, not deleted. If the work takes longer than the hidden time it reappears and runs twice. Repeated failures should move to a dead-letter queue.",
    "Habang nagtatrabaho ang consumer, nakatago lang ang message, hindi pa burado. Kapag lumampas sa visibility timeout ang trabaho, lilitaw ulit at tatakbo nang doble. Ang paulit-ulit na pumapalya ay sa dead-letter queue.",
    "Duplicate processing often means the visibility timeout is too short.",
    "Strict ordering means a FIFO queue with message group IDs.",
    "Long polling cuts empty responses and cost."),
  "kms-envelope-encryption-key-types": t(
    "Think of a small key locking a box and a master key locking the small key. Data is encrypted with the data key, and only the encrypted data key travels with the data.",
    "Isipin ang maliit na susi na nagkakandado ng kahon at master key na nagkakandado sa maliit na susi. Data key ang nag-e-encrypt ng data, at ang naka-encrypt na data key lang ang kasama ng data.",
    "Control rotation and key policy with a customer managed key.",
    "Multi-Region keys help decrypt replicated data in another Region."),
  "secrets-manager-vs-parameter-store": t(
    "Ask whether it must rotate by itself. If yes, Secrets Manager. If you just need a safe, cheap place for configuration and simple secrets, Parameter Store is enough.",
    "Itanong kung kailangang mag-rotate nang kusa. Kung oo, Secrets Manager. Kung ligtas at murang lalagyan lang ng configuration at simpleng secrets, sapat ang Parameter Store.",
    "Automatic database password rotation points to Secrets Manager.",
    "SecureString parameters are encrypted with KMS."),
  "cognito-user-vs-identity-pools": t(
    "Say it as two verbs. User pool signs you in. Identity pool gets you AWS keys for a short while. Many apps use both in that order.",
    "Dalawang pandiwa. User pool ang nagsa-sign in. Identity pool ang nagbibigay ng pansamantalang AWS credentials. Maraming app ang gumagamit ng dalawa sa ganoong ayos.",
    "API Gateway can authorize requests with user pool tokens.",
    "Direct access to S3 from the app needs identity pool credentials."),
  "aws-data-pipeline": t(
    "This is a legacy scheduler for data movement, closed to new customers. In modern answers choose Glue, Step Functions or Amazon MWAA instead.",
    "Lumang scheduler ito ng paglipat ng data at sarado na sa bagong customer. Sa modernong sagot, Glue, Step Functions o Amazon MWAA ang piliin.",
    "Recognise it in older questions only.",
    "Prefer Glue for serverless ETL."),
  "aws-audit-manager": t(
    "Audit Manager saves the manual screenshot hunt before an audit. It gathers evidence continuously and lines it up against a framework.",
    "Iniiwas ka ng Audit Manager sa manu-manong pagkuha ng screenshot bago mag-audit. Tuloy-tuloy nitong tinitipon ang ebidensya at itinatapat sa framework.",
    "Automate evidence collection for compliance points to Audit Manager.",
    "AWS service availability can change, so check the current status before choosing it for new work."),
  "data-lake-architecture-security": t(
    "Follow the data: land it raw in S3, describe it in the catalog, control access, transform into columnar zones, then query and visualise.",
    "Sundan ang data: ilapag na raw sa S3, ilarawan sa catalog, kontrolin ang access, i-transform sa columnar na zones, saka i-query at i-visualise.",
    "Separate raw, cleaned and curated zones.",
    "Keep analytics traffic private with VPC endpoints and encrypt with KMS."),
  "security-services-decision-guide": t(
    "Turn each service into the question it answers. Is something attacking, is something vulnerable, is something sensitive, is something misconfigured? The matching name follows.",
    "Gawing tanong ang bawat service. May umaatake ba, may vulnerability ba, may sensitibo ba, may maling configuration ba? Susunod ang pangalan.",
    "GuardDuty detects, Inspector scans, Macie classifies, Config evaluates.",
    "Prevention and detection are different, so read which one is asked."),
  "waf-shield-ddos-resilience": t(
    "Defend in rings. Edge services absorb volume, WAF filters requests, security groups and a hidden origin limit reach, and scaling soaks what remains.",
    "Dumepensa nang patong-patong. Edge services ang sumasalo ng dami, WAF ang nagsasala ng requests, security groups at nakatagong origin ang naglilimita, at scaling ang sumasalo sa natira.",
    "Rate-based WAF rules handle request floods from particular sources.",
    "Never leave the origin reachable around CloudFront."),
  "event-driven-service-selection": t(
    "Describe the relationship in one sentence. One worker should take each job: queue. Everyone should hear it: topic. Route by content: bus. Keep order and replay: stream.",
    "Ilarawan ang ugnayan sa isang pangungusap. Isang worker bawat trabaho: queue. Lahat dapat makarinig: topic. Route ayon sa laman: bus. May ayos at replay: stream.",
    "Decouple and buffer points to SQS.",
    "Legacy broker protocols point to Amazon MQ."),
  "step-functions-workflow-types": t(
    "Standard is for long, important, auditable processes. Express is for short, high-volume ones. Express can run work more than once, so keep those steps idempotent.",
    "Standard para sa mahaba, mahalaga at ma-audit na proseso. Express para sa maikli at napakarami. Puwedeng umulit ang takbo sa asynchronous Express kaya gawing idempotent ang steps.",
    "Human approval taking days needs a Standard workflow.",
    "High-rate event processing under five minutes fits Express."),
  "encryption-in-transit-patterns": t(
    "Trace one request and mark every hop. At each point decide whether the traffic is encrypted and who owns the certificate. Ending TLS at the load balancer is common, and re-encrypting behind it is possible.",
    "Sundan ang isang request at markahan ang bawat lipat. Sa bawat punto, tukuyin kung encrypted at kaninong certificate. Karaniwan ang pagtatapos ng TLS sa load balancer at puwedeng i-encrypt ulit sa likod.",
    "End-to-end encryption may need NLB TCP passthrough or re-encryption to targets.",
    "Enforce HTTPS on S3 with a policy condition on aws:SecureTransport."),
  "analytics-service-selection-redshift-emr": t(
    "Choose by how often and how complex. Occasional SQL on files is Athena, constant heavy warehousing is Redshift, and custom big data code is EMR.",
    "Pumili ayon sa dalas at hirap. Paminsan-minsang SQL sa files: Athena. Tuloy-tuloy na mabigat na warehouse: Redshift. Sariling big data code: EMR.",
    "Serverless and pay per query favours Athena.",
    "Search and log exploration favours OpenSearch."),
  "eventbridge-pipes-scheduler-event-bus": t(
    "Three tools, three shapes. A bus is many sources to many targets by rules, a pipe is one source to one target with filtering, and the scheduler is about time.",
    "Tatlong tool, tatlong hugis. Bus: maraming source sa maraming target ayon sa rules. Pipe: isang source sa isang target na may filtering. Scheduler: tungkol sa oras.",
    "Replace glue Lambda between a stream or queue and a target with Pipes.",
    "Large numbers of individual schedules point to EventBridge Scheduler."),
  "streaming-etl-flink-glue-databrew": t(
    "Decide between continuous and batch. Continuous calculations over a live stream point to Managed Service for Apache Flink, while scheduled transformation points to Glue.",
    "Pumili sa tuloy-tuloy o batch. Tuloy-tuloy na kalkulasyon sa live stream: Managed Service for Apache Flink. Naka-schedule na transformation: Glue.",
    "Windowed aggregations in real time point to Flink.",
    "Visual data cleaning without code points to DataBrew."),
  "ses-sns-email-notification-selection": t(
    "SNS is the system telling subscribers that something happened. SES is your application writing real email to customers, with sender reputation to protect.",
    "SNS ay system na nagsasabi sa subscribers na may nangyari. SES ay app mo na sumusulat ng totoong email sa customers, na may sender reputation na dapat ingatan.",
    "Marketing or transactional email points to SES.",
    "Set up SPF, DKIM and DMARC for better delivery."),
};

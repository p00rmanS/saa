import type { TeacherNotes } from "@/lib/types";
import { t } from "./helper";

// Networking and databases
export const batch3: Record<string, TeacherNotes> = {
  "aws-client-vpn": t(
    "Client VPN is for people, not offices. Each user installs a client and tunnels into the VPC. For a whole site connecting to AWS you want Site-to-Site VPN instead.",
    "Para sa tao ang Client VPN, hindi sa opisina. Bawat user ay may client na nagtu-tunnel papasok sa VPC. Kapag buong site ang ikokonekta, Site-to-Site VPN ang gamitin.",
    "Remote employees on laptops point to Client VPN.",
    "It can authenticate with certificates, Active Directory or SAML."),
  "vpc-peering": t(
    "Peering is a private road between exactly two VPCs. If A peers with B and B peers with C, A still cannot reach C. You also have to add routes on both sides.",
    "Pribadong daan ang peering sa pagitan ng eksaktong dalawang VPC. Kung A-B at B-C, hindi pa rin maaabot ni A si C. Kailangan ding maglagay ng routes sa magkabila.",
    "Peering is never transitive.",
    "Overlapping CIDR blocks cannot be peered."),
  "route-53-routing-policies": t(
    "Learn each policy by its question. How should I split? Weighted. Who is fastest? Latency. Where are you? Geolocation. Is the primary alive? Failover.",
    "Aralin ang bawat policy sa tanong niya. Paano hahatiin? Weighted. Sino ang pinakamabilis? Latency. Nasaan ka? Geolocation. Buhay ba ang primary? Failover.",
    "Gradual release between two stacks is weighted routing.",
    "Restrict or localise content by country is geolocation, not latency.",
    "Use alias records to point a zone apex at AWS resources."),
  "cloudfront-origins-security": t(
    "Close the back door. If users can reach the origin directly, your edge protections are bypassed. Use origin access control for S3 and restrict load balancers to CloudFront traffic.",
    "Isara ang likod na pinto. Kapag direktang naaabot ang origin, nalalampasan ang proteksyon sa edge. Origin access control para sa S3, at higpitan ang load balancer sa CloudFront traffic lang.",
    "Private S3 content through CloudFront uses origin access control.",
    "Signed URLs suit single files. Signed cookies suit many files."),
  "vpc-flow-logs": t(
    "Flow Logs are the phone bill of your network: who called whom and whether it connected, never what was said. Send them to CloudWatch Logs or S3 and query them.",
    "Ang Flow Logs ay parang phone bill ng network: sino ang tumawag kanino at kung kumonekta, hindi ang sinabi. Ipadala sa CloudWatch Logs o S3 at i-query.",
    "REJECT records help find blocked traffic.",
    "Packet contents need Traffic Mirroring."),
  "vpc-nat-egress-only-ipv6": t(
    "Both let private resources start connections out while blocking unsolicited connections in. NAT gateway handles IPv4, and the egress-only internet gateway does the same job for IPv6.",
    "Pareho nilang pinapayagan ang private resources na magsimula ng koneksyon palabas habang hinaharang ang hindi hinihinging papasok. NAT gateway sa IPv4, egress-only internet gateway sa IPv6.",
    "Outbound-only IPv6 means an egress-only internet gateway.",
    "A NAT gateway must sit in a public subnet for internet access."),
  "direct-connect-vpn-resilience": t(
    "Design the link as if one piece will fail. Two Direct Connect connections in separate locations give the strongest resilience, while a VPN backup is the economical choice.",
    "Idisenyo ang link na parang may papalya. Dalawang Direct Connect sa magkahiwalay na lokasyon ang pinakamatibay, at VPN backup ang matipid.",
    "Maximum resilience means separate devices and separate locations.",
    "Need connectivity this week points to VPN, not Direct Connect."),
  "network-cidr-subnets-routing": t(
    "Plan addresses like land that cannot be redrawn easily. Leave room to grow, never overlap with networks you may connect, and let the route table define whether a subnet is public.",
    "Planuhin ang address na parang lupang mahirap hatiin muli. Mag-iwan ng palugit, huwag mag-overlap sa network na ikokonekta, at route table ang nagsasabi kung public ang subnet.",
    "AWS reserves five IP addresses in every subnet.",
    "A subnet is public when its route table points to an internet gateway.",
    "The most specific route wins."),
  "transit-gateway-hybrid-routing": t(
    "Think of an airport hub. Every network connects once, and route tables decide which flights are allowed. That is how you keep development away from production on the same hub.",
    "Isipin ang airport hub. Isang beses lang kumokonekta ang bawat network, at route tables ang nagpapasya kung aling biyahe ang puwede. Ganyan paghiwalayin ang development at production sa iisang hub.",
    "Segmentation uses separate Transit Gateway route tables.",
    "More VPN throughput can use ECMP across multiple tunnels."),
  "route-53-resolver-hybrid-dns": t(
    "Name the direction of the question. On-premises asking about AWS names needs an inbound endpoint. AWS asking about on-premises names needs an outbound endpoint with forwarding rules.",
    "Pangalanan ang direksyon ng tanong. On-premises na nagtatanong ng AWS names: inbound endpoint. AWS na nagtatanong ng on-premises names: outbound endpoint na may forwarding rules.",
    "Inbound and outbound are from the VPC's point of view.",
    "Block lookups of malicious domains with DNS Firewall."),
  "vpc-endpoint-types-and-policies": t(
    "Two kinds, two behaviours. Gateway endpoints are free route entries for S3 and DynamoDB. Interface endpoints are private network interfaces that cost money but work for many services and from on premises.",
    "Dalawang klase. Gateway endpoints ay libreng route para sa S3 at DynamoDB. Interface endpoints ay private network interface na may bayad pero para sa maraming service at naaabot mula on-premises.",
    "Cheapest private access to S3 from a VPC is a gateway endpoint.",
    "Endpoint policies limit what can be reached through the endpoint."),
  "caching-and-edge-decision-guide": t(
    "Ask where the repeated work happens and cache just in front of it. Static content at the edge, API responses at API Gateway, database reads in ElastiCache or DAX.",
    "Itanong kung saan umuulit ang trabaho at mag-cache sa harap mismo. Static content sa edge, API responses sa API Gateway, database reads sa ElastiCache o DAX.",
    "DAX is only for DynamoDB.",
    "Plan how stale data may be and set time to live accordingly."),
  "network-troubleshooting-reachability-lattice": t(
    "Pick the tool by the question. Why can't they connect is Reachability Analyzer. What did connect is Flow Logs. What was inside the packets is Traffic Mirroring.",
    "Piliin ang tool ayon sa tanong. Bakit hindi makakonekta: Reachability Analyzer. Ano ang kumonekta: Flow Logs. Ano ang laman ng packets: Traffic Mirroring.",
    "Reachability Analyzer checks configuration without sending packets.",
    "Service-to-service connectivity across VPCs with auth policies points to VPC Lattice."),
  "vpc-sharing-ram-multi-account-networking": t(
    "Instead of building bridges between many islands, put the teams on one island. A central account owns the network and shares subnets, while each account owns its own resources.",
    "Sa halip na maraming tulay sa maraming isla, ilagay ang mga team sa iisang isla. May-ari ng network ang central account at nagsha-share ng subnets, at bawat account ang may-ari ng sarili niyang resources.",
    "Sharing subnets across accounts in an organization uses AWS RAM.",
    "Participants cannot change the shared network itself."),
  "database-decision-framework": t(
    "Ask about the data shape and access pattern before the brand name. Joins and transactions suggest relational, key lookups at huge scale suggest DynamoDB, and analytics suggests Redshift.",
    "Itanong muna ang hugis ng data at paraan ng pag-access bago ang pangalan. Joins at transactions ay relational, key lookup sa napakalaking scale ay DynamoDB, at analytics ay Redshift.",
    "Graph relationships point to Neptune.",
    "MongoDB compatibility points to DocumentDB and Cassandra to Keyspaces."),
  "amazon-aurora-serverless": t(
    "It is Aurora whose capacity moves with demand, measured in capacity units. It fits spiky or unpredictable traffic where provisioning for the peak would waste money.",
    "Aurora ito na sumasabay ang capacity sa demand, sinusukat sa capacity units. Bagay sa pabigla-bigla o hindi mahulaang traffic na masasayang kung para sa peak ang ilalaan.",
    "Unpredictable or intermittent relational workload points to Aurora Serverless.",
    "Steady heavy load is often cheaper on provisioned instances."),
  "amazon-documentdb": t(
    "DocumentDB stores JSON-like documents and speaks the MongoDB API. Choose it when an application already uses MongoDB and you want AWS to run the database.",
    "Nag-iimbak ang DocumentDB ng JSON-like na documents at nakakaintindi ng MongoDB API. Piliin kapag MongoDB na ang gamit ng app at gusto mong AWS ang magpatakbo.",
    "MongoDB compatible is the trigger phrase.",
    "Key-value at massive scale with no MongoDB need points to DynamoDB."),
  "amazon-neptune": t(
    "Use a graph database when the questions are about relationships: friends of friends, fraud rings or recommendations. Doing that with joins gets slow quickly.",
    "Gumamit ng graph database kapag tungkol sa ugnayan ang tanong: kaibigan ng kaibigan, fraud ring o recommendations. Mabilis bumagal kapag joins ang gamit.",
    "Highly connected data points to Neptune.",
    "It supports graph query languages such as Gremlin, openCypher and SPARQL."),
  "amazon-keyspaces": t(
    "Keyspaces is a managed, serverless service compatible with Apache Cassandra. Its main use is moving Cassandra workloads without managing clusters.",
    "Managed at serverless na service ang Keyspaces na compatible sa Apache Cassandra. Pangunahing gamit ang paglipat ng Cassandra workloads nang walang pinapatakbong cluster.",
    "Cassandra or CQL in the question points to Keyspaces.",
    "It is not the choice for relational joins."),
  "rds-multi-az-read-replicas": t(
    "Keep the two ideas apart. Multi-AZ is the spare that takes over. Read replicas are extra readers that reduce load. The classic Multi-AZ standby serves no reads.",
    "Paghiwalayin ang dalawa. Ang Multi-AZ ang reserbang papalit. Ang read replicas ay dagdag na tagabasa. Hindi nagseserbisyo ng reads ang klasikong Multi-AZ standby.",
    "Automatic failover points to Multi-AZ.",
    "Heavy reporting queries point to a read replica.",
    "The Multi-AZ DB cluster option has two readable standbys."),
  "dynamodb-capacity-dax-global-tables": t(
    "Choose on-demand when traffic is unknown and provisioned with auto scaling when it is steady. Add DAX for microsecond reads and Global Tables for multi-Region writes.",
    "On-demand kapag hindi alam ang traffic, provisioned na may auto scaling kapag steady. Dagdag na DAX para sa microsecond reads at Global Tables para sa multi-Region writes.",
    "Microsecond reads on DynamoDB point to DAX.",
    "Active-active across Regions points to Global Tables."),
  "rds-proxy-aurora-global-database": t(
    "Two different pains. Too many connections is solved by RDS Proxy. Surviving a Region failure or serving distant readers is solved by Aurora Global Database.",
    "Dalawang magkaibang sakit. Sobrang daming koneksyon: RDS Proxy. Pagbagsak ng Region o malalayong tagabasa: Aurora Global Database.",
    "Lambda exhausting database connections points to RDS Proxy.",
    "Cross-Region recovery with very low data loss points to Aurora Global Database."),
  "elasticache-redis-vs-memcached": t(
    "If the question mentions failover, persistence, sorted sets or publish and subscribe, pick Redis OSS or Valkey. Memcached is the plain, multi-threaded cache with none of those.",
    "Kapag may failover, persistence, sorted sets o pub/sub sa tanong, Redis OSS o Valkey. Ang Memcached ay simple at multi-threaded na cache na wala ng mga iyon.",
    "Leaderboards point to sorted sets.",
    "Cache-aside loads on a miss. Write-through updates on every write."),
  "aurora-features-endpoints": t(
    "Because storage is shared and self-healing, replicas are cheap to add and quick to promote. Send writes to the cluster endpoint and reads to the reader endpoint.",
    "Dahil shared at self-healing ang storage, madaling magdagdag ng replica at mabilis i-promote. Writes sa cluster endpoint, reads sa reader endpoint.",
    "A fast copy of production for testing points to cloning.",
    "Backtrack rewinds Aurora MySQL without a restore."),
  "amazon-qldb": t(
    "Learn this one as history. QLDB was a ledger database with a verifiable change record, and AWS ended support in July 2025. Recognise it in old material, but do not choose it for new designs.",
    "Aralin ito bilang kasaysayan. Ledger database ang QLDB na may mapapatunayang tala ng pagbabago, at tinapos ng AWS ang suporta noong July 2025. Kilalanin sa lumang materyales pero huwag piliin sa bagong disenyo.",
    "Old question wording: immutable, cryptographically verifiable ledger.",
    "AWS pointed users toward Aurora PostgreSQL as a migration path."),
  "amazon-timestream": t(
    "Match the storage layout to the query. Time series data arrives stamped and is read by time range. Note that Timestream for LiveAnalytics is no longer open to new customers, and Timestream for InfluxDB remains.",
    "Itugma ang ayos ng storage sa query. May timestamp ang time series data at binabasa ayon sa saklaw ng oras. Tandaang sarado na sa bagong customer ang Timestream for LiveAnalytics at ang Timestream for InfluxDB ang nananatili.",
    "IoT sensor readings over time is the classic time series phrase.",
    "Columnar analytics over large history points to Redshift or S3 with Athena."),
  "rds-backup-restore-encryption": t(
    "Automated backups let you rewind to a moment. Snapshots are bookmarks you keep. Either way a restore gives a new database with a new endpoint, so plan the switch.",
    "Pinapabalik ka ng automated backups sa isang sandali. Ang snapshots ay bookmark na itinatago mo. Sa alinman, bagong database na may bagong endpoint ang restore, kaya planuhin ang lipat.",
    "To encrypt an unencrypted database, copy a snapshot with encryption and restore it.",
    "Automated backup retention goes up to 35 days."),
  "dynamodb-data-modeling-access-patterns": t(
    "List the questions first, then design keys that answer them. A good partition key spreads traffic evenly, the sort key orders related items, and indexes cover the extra questions.",
    "Ilista muna ang mga tanong, saka idisenyo ang keys na sasagot. Pinapantay ng mahusay na partition key ang traffic, inaayos ng sort key ang magkakaugnay na items, at indexes ang sa dagdag na tanong.",
    "Scans are expensive. Prefer queries on keys or indexes.",
    "A local secondary index must be created with the table. A global one can be added later."),
  "rds-storage-performance-insights-maintenance": t(
    "Diagnose before upgrading. Performance Insights style views show which query and which wait is hurting. Then decide between better storage, a bigger instance or fixing the query.",
    "Mag-diagnose bago mag-upgrade. Ipinapakita ng performance views kung aling query at wait ang may problema. Saka pumili: mas mahusay na storage, mas malaking instance o ayusin ang query.",
    "Storage auto scaling prevents running out of space.",
    "Multi-AZ shortens downtime for many maintenance actions.",
    "AWS has been moving Performance Insights into CloudWatch Database Insights."),
  "rds-custom-blue-green-aurora-io-optimized": t(
    "Blue/green gives you a synchronised copy to change and test before switching. RDS Custom is for software that demands operating system access. I/O-Optimized pays off when I/O is a large part of the bill.",
    "Binibigyan ka ng blue/green ng naka-sync na kopyang babaguhin at susubukan bago lumipat. RDS Custom para sa software na kailangan ng OS access. Sulit ang I/O-Optimized kapag malaki ang bahagi ng I/O sa bill.",
    "Safer major version upgrades point to blue/green deployments.",
    "Needing OS access on managed Oracle or SQL Server points to RDS Custom."),
};

import type { TeacherNotes } from "@/lib/types";
import { t } from "./helper";

// Orientation, IAM and storage
export const batch1: Record<string, TeacherNotes> = {
  "role-of-a-solutions-architect": t(
    "Your job in this exam is not to build the biggest system but the one that fits the stated need. Every question gives you a goal and a limit, such as lowest cost or least operational work. Treat that limit as the tie-breaker between options that would all work.",
    "Hindi pinakamalaking system ang hanap sa exam kundi ang bagay sa sinabing pangangailangan. May goal at limitasyon ang bawat tanong, gaya ng pinakamura o pinakakaunting operasyon. Ang limitasyong iyon ang pambasag ng tabla sa mga option na gagana naman.",
    "Underline the qualifier: most cost-effective, least operational overhead, most secure.",
    "An answer that works but ignores the qualifier is a distractor."),
  "reading-scenario-questions": t(
    "Read the last sentence first so you know what is being asked, then read the story and collect hard facts. Cross out options that break a fact before comparing the rest. This turns four choices into two very quickly.",
    "Basahin muna ang huling pangungusap para alam mo ang tinatanong, saka ang kuwento at tipunin ang mga tiyak na detalye. Burahin muna ang option na lumalabag sa detalye bago ikumpara ang natira. Mabilis magiging dalawa na lang ang pagpipilian.",
    "Numbers matter: duration, size, request rate and recovery time all rule options out.",
    "Flag a long question and come back instead of spending five minutes on it.",
    "Answer every question, since there is no penalty for guessing."),
  "aws-global-infrastructure": t(
    "Think in three sizes. A Region is a geographic area, an Availability Zone is one or more isolated data centres inside it, and edge locations are many small sites close to users. Use more Availability Zones for availability, more Regions for disaster recovery or global users, and edge locations for speed.",
    "Isipin sa tatlong laki. Ang Region ay isang lugar sa mundo, ang Availability Zone ay isa o higit pang hiwalay na data center sa loob nito, at ang edge locations ay maraming maliliit na site malapit sa users. Maraming AZ para sa availability, maraming Region para sa DR o global users, at edge para sa bilis.",
    "High availability in one Region means multiple AZs.",
    "Data must stay in a country means choose the Region and do not replicate out of it."),
  "cloud-computing-fundamentals-ccp": t(
    "Anchor the vocabulary to a picture. With IaaS you manage the operating system and up, with PaaS you bring code and data, and with SaaS you just use the product. The benefits the exam repeats are pay as you go, elasticity and global reach.",
    "Ikabit ang mga salita sa larawan. Sa IaaS, ikaw ang bahala mula operating system pataas; sa PaaS, code at data lang ang dala mo; sa SaaS, gagamit ka na lang. Paulit-ulit na benepisyo sa exam ang pay as you go, elasticity at global reach.",
    "Elasticity is automatic growing and shrinking. Scalability is the ability to grow.",
    "Trading capital expense for variable expense is a favourite phrasing."),
  "aws-account-first-steps-root-user-mfa": t(
    "The root user is the one key that opens everything, so protect it first and then put it away. Turn on MFA, remove any root access keys, create everyday access through IAM Identity Center or IAM, and set a budget alert before launching anything.",
    "Ang root user ang susi sa lahat, kaya protektahan muna at itabi. Buksan ang MFA, alisin ang root access keys, gumawa ng pang-araw-araw na access gamit ang IAM Identity Center o IAM, at maglagay ng budget alert bago maglunsad ng kahit ano.",
    "Any option that uses root for daily work is wrong.",
    "Few tasks require root, such as closing the account or changing certain account settings."),
  "aws-pricing-fundamentals-free-tier-tco": t(
    "Almost every bill comes from three things: compute time, stored data and data going out. Ask which of the three dominates in a scenario, and the cost-saving answer usually targets that one.",
    "Halos lahat ng bill ay galing sa tatlo: oras ng compute, naka-imbak na data, at data na lumalabas. Tanungin kung alin ang pinakamalaki sa scenario, at doon karaniwang nakatuon ang sagot na nakakatipid.",
    "Data transfer into AWS is generally free. Data out to the internet is charged.",
    "Pricing Calculator estimates before you build. Cost Explorer analyses after you spend.",
    "Free Tier terms changed for accounts created from mid-July 2025, so older material may differ."),
  "cloud-adoption-framework-ccp": t(
    "CAF splits a migration into six viewpoints so no group is forgotten. Three lean toward the business side: business, people and governance. Three lean technical: platform, security and operations.",
    "Hinahati ng CAF ang migration sa anim na pananaw para walang grupong makalimutan. Tatlo ang panig sa negosyo: business, people at governance. Tatlo ang teknikal: platform, security at operations.",
    "Remember the six as BPG and PSO.",
    "Training and culture questions belong to the People perspective."),
  "regions-edge-local-zones-wavelength-outposts": t(
    "Each option moves AWS closer to something different. Local Zones move it near a big city, Wavelength puts it inside a telecom 5G network, and Outposts places AWS hardware in your own building. Choose by where the latency or residency requirement sits.",
    "Bawat isa ay naglalapit ng AWS sa ibang bagay. Local Zones ay malapit sa malaking lungsod, Wavelength ay nasa loob ng 5G network ng telco, at Outposts ay AWS hardware sa sarili mong gusali. Piliin ayon sa kung nasaan ang latency o residency na kailangan.",
    "5G mobile devices needing very low latency points to Wavelength.",
    "On-premises with AWS APIs points to Outposts."),
  "aws-service-map-quick-reference": t(
    "Use this as a recall drill, not reading material. Cover the descriptions, say what each service does in one breath, and mark the ones you hesitate on. Those hesitations are your study list.",
    "Gawin itong recall drill, hindi babasahin lang. Takpan ang paglalarawan, sabihin sa isang hinga ang gawa ng bawat service, at markahan ang pinag-iisipan mo. Iyon ang aaralin mo.",
    "Group services by job: compute, storage, database, network, security.",
    "Learn the one phrase that makes each service different from its neighbour."),
  "ccp-security-compliance-refresher": t(
    "Start every security question by asking who is responsible. Then match the verb: who did it is CloudTrail, find threats is GuardDuty, find sensitive data is Macie, and download compliance reports is Artifact.",
    "Simulan ang bawat security na tanong sa kung sino ang responsable. Saka itugma ang pandiwa: sino ang gumawa ay CloudTrail, maghanap ng banta ay GuardDuty, maghanap ng sensitibong data ay Macie, at mag-download ng compliance reports ay Artifact.",
    "Physical security is always AWS.",
    "Your data, identities and configuration are always yours."),
  "ccp-billing-pricing-support-refresher": t(
    "Separate the billing tools by tense. Pricing Calculator looks forward, Cost Explorer looks back and forecasts, Budgets watches and warns, and the Cost and Usage Report gives the full detail.",
    "Paghiwalayin ang billing tools ayon sa panahon. Pricing Calculator ay pasulong, Cost Explorer ay pabalik at may forecast, Budgets ay nagbabantay at nagbababala, at ang Cost and Usage Report ang pinakadetalyado.",
    "Alert when spend passes a limit is Budgets.",
    "Support plan names changed in late 2025, so check the current page for names and prices."),
  "ccp-to-saa-bridge-how-to-think": t(
    "Change the question you ask yourself. Do not stop at what a service is. Say why it wins here and why the closest alternative loses. If you can say both, you are thinking at associate level.",
    "Baguhin ang tanong mo sa sarili. Huwag huminto sa kung ano ang service. Sabihin kung bakit ito ang panalo rito at bakit talo ang pinakamalapit na alternatibo. Kapag kaya mong sabihin ang dalawa, associate level ka na.",
    "Eliminate on hard limits first, then compare operations and cost.",
    "Practise explaining wrong options, not only right ones."),
  "shared-responsibility-account-security": t(
    "Draw a line that moves. On EC2 you patch the operating system. On RDS AWS patches it but you still control access and data. On Lambda you care mainly about code, permissions and data.",
    "Gumuhit ng linyang gumagalaw. Sa EC2, ikaw ang nagpa-patch ng operating system. Sa RDS, AWS ang nagpa-patch pero ikaw pa rin sa access at data. Sa Lambda, code, permissions at data ang pangunahing iniintindi mo.",
    "The more managed the service, the less you patch.",
    "Encryption choices and IAM permissions are always your job."),
  "iam-policy-evaluation-sts-scps": t(
    "Evaluate like a series of gates. Any explicit deny ends it. Otherwise every limiting layer, such as an SCP or a boundary, must permit the action, and something must actually grant it. Silence means deny.",
    "Suriin na parang sunod-sunod na gate. Kapag may explicit deny, tapos na. Kung wala, dapat pumayag ang bawat naglilimitang layer gaya ng SCP o boundary, at may talagang nagbibigay ng permiso. Kapag tahimik, deny.",
    "SCPs never grant permissions. They only set the maximum.",
    "SCPs do not restrict the management account."),
  "iam-policy-conditions-abac": t(
    "A condition adds an only if to a statement. With ABAC you compare tags on the person with tags on the resource, so one policy keeps working when new projects appear.",
    "Ang condition ay naglalagay ng kung lang sa statement. Sa ABAC, ikinukumpara ang tags ng tao sa tags ng resource, kaya iisang policy pa rin kahit may bagong proyekto.",
    "Permissions that scale with new teams or projects point to ABAC.",
    "aws:SourceIp, aws:RequestedRegion and aws:MultiFactorAuthPresent are common conditions.",
    "Control who can change tags, or ABAC can be bypassed."),
  "organizations-scp-control-tower-design": t(
    "An account is the strongest wall you get cheaply. Organise accounts into units by purpose, put guardrails on the units, and let Control Tower set up the landing zone so new accounts start compliant.",
    "Ang account ang pinakamatibay na pader na mura. Ayusin ang accounts sa organizational units ayon sa layunin, lagyan ng guardrails ang units, at hayaang itayo ng Control Tower ang landing zone para compliant agad ang bagong account.",
    "Prevent any account from leaving a Region or disabling CloudTrail with an SCP.",
    "Quickly set up a governed multi-account environment is Control Tower."),
  "identity-service-decision-guide": t(
    "Name the identity first. Employees go to IAM Identity Center, app customers to Cognito, an existing Active Directory to AWS Directory Service, and AWS workloads to IAM roles.",
    "Pangalanan muna kung sino. Empleyado ay IAM Identity Center, customer ng app ay Cognito, may Active Directory na ay AWS Directory Service, at AWS workloads ay IAM roles.",
    "Servers outside AWS needing temporary credentials points to IAM Roles Anywhere.",
    "Long-lived access keys on servers are rarely the right answer."),
  "iam-access-denied-troubleshooting-playbook": t(
    "Troubleshoot from the strongest control to the weakest. Look for an explicit deny, then SCPs and boundaries, then identity and resource policies, and finally service extras such as the KMS key policy.",
    "Mag-troubleshoot mula pinakamalakas na kontrol pababa. Hanapin ang explicit deny, saka SCP at boundaries, saka identity at resource policies, at huli ang dagdag ng service gaya ng KMS key policy.",
    "CloudTrail shows the failed call and who made it.",
    "Object access that works unencrypted but fails encrypted usually means KMS permission."),
  "s3-storage-classes-lifecycle": t(
    "Pick the class from two questions: how often is it read and how fast must it come back. If you cannot predict access, Intelligent-Tiering decides for you. Lifecycle rules then move or expire objects on a schedule.",
    "Piliin ang class sa dalawang tanong: gaano kadalas basahin at gaano kabilis dapat makuha. Kung hindi mahulaan ang access, Intelligent-Tiering ang bahala. Ang lifecycle rules ang naglilipat o nagbubura ayon sa schedule.",
    "Unknown or changing access pattern points to Intelligent-Tiering.",
    "Re-creatable, infrequently read data can use One Zone-IA.",
    "Watch minimum storage duration charges for short-lived objects."),
  "s3-security-encryption": t(
    "Separate two questions: who may reach the object and who holds the key. Block Public Access and policies answer the first. SSE-S3, SSE-KMS or client-side encryption answer the second.",
    "Paghiwalayin ang dalawang tanong: sino ang puwedeng umabot sa object at sino ang may hawak ng susi. Block Public Access at policies ang sagot sa una. SSE-S3, SSE-KMS o client-side encryption ang sa pangalawa.",
    "Audit trail and control over key use points to SSE-KMS.",
    "New objects are encrypted with SSE-S3 by default.",
    "High request volume with SSE-KMS can use S3 Bucket Keys to cut KMS calls."),
  "ebs-volume-types-snapshots": t(
    "SSD for random small operations, HDD for large sequential reads. Start with gp3, move to io2 for demanding databases, and remember a volume lives in one AZ, so snapshots are how it travels.",
    "SSD para sa random na maliliit na operasyon, HDD para sa malalaking sunud-sunod na basa. Magsimula sa gp3, lumipat sa io2 para sa mabibigat na database, at tandaang nasa isang AZ ang volume kaya snapshot ang paraan para ilipat.",
    "gp3 lets you set IOPS and throughput separately from size.",
    "HDD volume types cannot be boot volumes.",
    "To encrypt an unencrypted volume, copy its snapshot with encryption and create a new volume."),
  "efs-performance-throughput-storage-classes": t(
    "EFS is the shared folder many Linux servers mount at once. Default to General Purpose performance and Elastic throughput, then use lifecycle management to move cold files to cheaper classes.",
    "Ang EFS ang shared na folder na sabay-sabay na kinakabit ng maraming Linux server. Simulan sa General Purpose at Elastic throughput, saka gamitin ang lifecycle management para ilipat ang malamig na files sa mas murang class.",
    "Many instances across AZs sharing files points to EFS.",
    "One Zone classes trade AZ resilience for lower cost."),
  "s3-replication-performance": t(
    "Replication copies new objects to another bucket after you enable versioning on both sides. For existing objects use Batch Replication. For speed, add prefixes, parallel requests and multipart.",
    "Kinokopya ng replication ang bagong objects sa ibang bucket kapag naka-versioning ang magkabila. Para sa dating objects, Batch Replication. Para sa bilis, dagdag na prefixes, parallel requests at multipart.",
    "Versioning is required on source and destination.",
    "A replication time guarantee points to S3 Replication Time Control.",
    "Replication does not chain from bucket A through B to C automatically."),
  "storage-gateway-types": t(
    "Match the gateway to what the on-premises application already speaks: files, block disks or tapes. The application barely changes while the data lands in AWS.",
    "Itugma ang gateway sa sinasalita na ng on-premises app: files, block disks o tapes. Halos walang babaguhin sa app habang napupunta sa AWS ang data.",
    "NFS or SMB to S3 is File Gateway. iSCSI is Volume Gateway.",
    "Cached volumes keep hot data local. Stored volumes keep the full copy local."),
  "aws-backup-vault-lock-policies": t(
    "Write the policy once: how often, how long to keep, when to go cold and where to copy. Then lock the vault if nobody should be able to shorten that promise.",
    "Isulat nang isang beses ang policy: gaano kadalas, gaano katagal itatago, kailan ilalagay sa cold, at saan kokopyahin. Saka i-lock ang vault kung walang dapat makapagpaikli ng pangakong iyon.",
    "Tag-based resource assignment covers new resources automatically.",
    "Compliance mode Vault Lock cannot be removed after its cooling-off period."),
  "s3-events-access-points-static-hosting": t(
    "Three separate tools live here. Events start work when objects change, access points give each team its own entry with its own policy, and static hosting serves web files. Put CloudFront in front when you need HTTPS.",
    "Tatlong magkakaibang gamit ito. Events ang nagpapasimula ng trabaho kapag may nagbago, access points ang nagbibigay ng sariling pasukan at policy sa bawat team, at static hosting ang naghahain ng web files. Lagyan ng CloudFront kapag kailangan ng HTTPS.",
    "S3 website endpoints do not support HTTPS by themselves.",
    "The same action on millions of existing objects points to S3 Batch Operations."),
  "storage-service-decision-guide": t(
    "Decide the shape first. A disk for one server is EBS, a shared file system is EFS or FSx, and objects reached over an API are S3. Only then compare cost tiers.",
    "Unahin ang hugis. Disk para sa isang server ay EBS, shared file system ay EFS o FSx, at objects na inaabot sa API ay S3. Saka pa lang ikumpara ang presyo.",
    "SMB and Windows means FSx for Windows File Server.",
    "Temporary very fast scratch data can sit on instance store."),
  "s3-express-one-zone-mountpoint-performance": t(
    "S3 Express One Zone trades multi-AZ resilience for very low, consistent latency, so place compute in the same zone. Mountpoint lets tools that expect files read a bucket directly.",
    "Ipinagpapalit ng S3 Express One Zone ang multi-AZ resilience sa napakababa at consistent na latency, kaya ilagay ang compute sa parehong zone. Pinapayagan ng Mountpoint na basahin ng tools na naghahanap ng files ang bucket nang diretso.",
    "Single-digit millisecond object access for ML or analytics points to Express One Zone.",
    "Mountpoint is not a full POSIX file system, so use EFS or FSx when you need that."),
};

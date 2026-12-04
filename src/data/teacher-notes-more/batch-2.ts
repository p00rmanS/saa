import type { TeacherNotes } from "@/lib/types";
import { t } from "./helper";

// Compute and containers
export const batch2: Record<string, TeacherNotes> = {
  "aws-batch": t(
    "Think of a job queue with compute that appears when work arrives and leaves when it is done. You define jobs and priorities, and Batch picks and manages the capacity on EC2, Spot or Fargate.",
    "Isipin ang pila ng trabaho na may compute na lumilitaw pagdating ng gawain at nawawala pagkatapos. Ikaw ang nagtatakda ng jobs at priority, at si Batch ang pumipili at nangangasiwa ng capacity sa EC2, Spot o Fargate.",
    "Batch jobs longer than the Lambda limit of 15 minutes often point to AWS Batch.",
    "Use Spot capacity for interruptible batch work."),
  "amazon-ecr": t(
    "ECR is the shelf where your container images are stored. Access is controlled with IAM, images can be scanned for vulnerabilities, and lifecycle policies stop old images from piling up.",
    "Ang ECR ang lalagyan ng container images mo. IAM ang kumokontrol ng access, puwedeng i-scan ang images para sa vulnerabilities, at lifecycle policies ang pumipigil sa pag-ipon ng luma.",
    "Reduce image storage cost with an ECR lifecycle policy.",
    "Private subnets can pull images through VPC endpoints without a NAT gateway."),
  "aws-outposts": t(
    "Outposts is a piece of AWS installed in your building, using the same APIs. Choose it when data or latency forces the workload to stay on site but the team wants the AWS way of operating.",
    "Ang Outposts ay piraso ng AWS na nasa sarili mong gusali, parehong APIs. Piliin kapag pinipilit ng data o latency na manatili sa site pero AWS na paraan ng pagpapatakbo ang gusto ng team.",
    "Local data processing with AWS APIs on premises points to Outposts.",
    "You provide space, power and network connectivity back to a Region."),
  "aws-serverless-application-repository": t(
    "It is a catalogue of ready-made serverless apps that you deploy into your own account. Review the permissions an app asks for before deploying it.",
    "Katalogo ito ng handang serverless apps na ide-deploy sa sarili mong account. Suriin muna ang hinihinging permissions bago i-deploy.",
    "Find and reuse a published serverless application points to this repository.",
    "Applications are described with AWS SAM templates."),
  "vmware-cloud-on-aws": t(
    "This lets VMware teams keep their tools and move virtual machines to AWS hardware without converting them. Recognise it for fast data centre exits where VMware skills must be kept. Its commercial arrangement has changed since Broadcom took over VMware, so check current terms.",
    "Hinahayaan nitong gamitin ng VMware teams ang dati nilang tools at ilipat ang VMs sa AWS hardware nang walang conversion. Kilalanin ito sa mabilisang pag-alis sa data center na VMware pa rin. Nagbago ang bentahan nito mula nang hawakan ng Broadcom ang VMware, kaya tingnan ang kasalukuyang terms.",
    "Migrate vSphere workloads without refactoring is the classic phrase.",
    "Converting servers to native EC2 is Application Migration Service instead."),
  "aws-wavelength": t(
    "Wavelength places compute at the edge of a mobile carrier's 5G network so traffic from phones does not travel the public internet first. It is only the right answer when 5G mobile latency is the point.",
    "Inilalagay ng Wavelength ang compute sa gilid ng 5G network ng carrier para hindi muna dumaan sa public internet ang traffic ng phone. Tama lang ito kapag 5G mobile latency ang punto.",
    "Real-time apps for 5G devices point to Wavelength.",
    "Low latency to a metro area without 5G points to Local Zones."),
  "amazon-ecs-anywhere": t(
    "The ECS control plane stays in AWS while the containers run on your own servers. You get one way to schedule tasks in both places.",
    "Nasa AWS ang ECS control plane habang tumatakbo ang containers sa sarili mong servers. Iisang paraan ng pag-schedule sa magkabila.",
    "Run ECS tasks on premises points to ECS Anywhere.",
    "On-premises machines register through the SSM Agent and ECS agent."),
  "amazon-eks-anywhere": t(
    "EKS Anywhere creates and runs Kubernetes clusters on your own infrastructure with AWS tooling. Unlike ECS Anywhere, the control plane also runs on your side.",
    "Gumagawa at nagpapatakbo ang EKS Anywhere ng Kubernetes clusters sa sarili mong imprastraktura gamit ang AWS tooling. Hindi gaya ng ECS Anywhere, nasa panig mo rin ang control plane.",
    "Kubernetes on premises with AWS support points to EKS Anywhere.",
    "It can run without a constant connection to AWS."),
  "amazon-eks-distro": t(
    "EKS Distro is the free, open-source set of Kubernetes components that EKS uses. You download it and operate everything yourself.",
    "Ang EKS Distro ay libre at open-source na set ng Kubernetes components na gamit ng EKS. Ikaw ang magda-download at magpapatakbo ng lahat.",
    "Same Kubernetes builds as EKS but fully self-managed points to EKS Distro.",
    "Distro is software. EKS Anywhere adds the cluster lifecycle tooling."),
  "ec2-purchasing-options-placement-groups": t(
    "Choose how to pay from the usage shape and how to place from the failure and latency need. Cluster groups chase speed, spread groups protect a few critical instances, and partition groups protect big distributed systems.",
    "Piliin ang bayad ayon sa hugis ng gamit at ang placement ayon sa failure at latency. Cluster para sa bilis, spread para protektahan ang ilang kritikal na instance, at partition para sa malalaking distributed system.",
    "Lowest network latency between nodes means a cluster placement group.",
    "Per-socket or per-core licences point to Dedicated Hosts."),
  "ec2-instance-store-and-amis": t(
    "Instance store is a scratch pad on the host itself: very fast and temporary. The AMI is your mould for new servers. Keep anything that must survive on EBS, EFS or S3.",
    "Ang instance store ay scratch pad sa mismong host: napakabilis at pansamantala. Ang AMI ang hulmahan ng bagong server. Ang dapat manatili ay ilagay sa EBS, EFS o S3.",
    "Data is lost on stop, hibernate or terminate, but survives a reboot.",
    "AMIs are Regional, so copy them to use in another Region."),
  "gateway-load-balancer": t(
    "Use it when every packet must pass through firewalls or inspection appliances from vendors. It sends traffic to the appliance fleet and back without the application noticing.",
    "Gamitin kapag bawat packet ay dapat dumaan sa firewall o inspection appliances ng vendor. Pinapadaan nito sa mga appliance at pabalik nang hindi napapansin ng app.",
    "Third-party virtual appliances at scale points to Gateway Load Balancer.",
    "It uses the GENEVE protocol and Gateway Load Balancer endpoints."),
  "lambda-concurrency-and-vpc": t(
    "Concurrency is how many copies run at once. Reserved concurrency sets aside and caps a share, while provisioned concurrency keeps copies warm. Attach a VPC only to reach private resources, and remember internet access then needs a NAT path.",
    "Ang concurrency ay kung ilang kopya ang sabay na tumatakbo. Ang reserved ay naglalaan at naglilimita ng bahagi, ang provisioned ay nagpapainit ng kopya. Mag-VPC lang kung kailangan ng private resources, at tandaang NAT na ang daan sa internet.",
    "Cold start complaints point to provisioned concurrency.",
    "Protect a database from too many connections with RDS Proxy and a concurrency limit."),
  "auto-scaling-policies-lifecycle-hooks": t(
    "Start with target tracking because it behaves like a thermostat. Add scheduled or predictive scaling for known patterns, and use lifecycle hooks when an instance needs setup or cleanup time.",
    "Magsimula sa target tracking dahil parang thermostat. Dagdagan ng scheduled o predictive para sa kilalang pattern, at lifecycle hooks kapag kailangan ng instance ng oras mag-setup o maglinis.",
    "Queue workers should scale on backlog per instance.",
    "Slow-booting instances can be helped by warm pools."),
  "alb-vs-nlb-features": t(
    "Ask which layer the decision is made at. If it depends on paths, hosts or headers, that is ALB. If it is raw connections, extreme scale or a fixed IP, that is NLB.",
    "Itanong kung saang layer ang pasya. Kung nakadepende sa path, host o header, ALB iyon. Kung raw na koneksyon, sobrang laking scale o fixed IP, NLB iyon.",
    "Static IP per Availability Zone points to NLB.",
    "An NLB can sit in front of an ALB when you need both static IPs and path routing."),
  "containers-ecs-eks-fargate-decision": t(
    "Make two separate choices: the orchestrator, ECS or EKS, and the capacity, EC2 or Fargate. Then give each task or pod its own role.",
    "Dalawang hiwalay na pasya: orchestrator (ECS o EKS) at capacity (EC2 o Fargate). Saka bigyan ng sariling role ang bawat task o pod.",
    "Least operational overhead for containers is usually ECS on Fargate.",
    "The task role is for the application. The execution role is for pulling images and writing logs."),
  "aws-app2container": t(
    "It inspects a running Java or .NET app and produces a container image and deployment files. AWS has closed it to new customers, so recognise it but expect newer modernisation tools in real projects.",
    "Sinusuri nito ang tumatakbong Java o .NET app at gumagawa ng container image at deployment files. Sarado na ito sa bagong customer, kaya kilalanin pero asahang mas bagong tools sa totoong proyekto.",
    "Containerise an existing app without rewriting is the old exam phrase.",
    "Do not choose retired services for brand new designs."),
  "ec2-instance-families-hibernation": t(
    "Read the letters as hints: compute, memory, storage, accelerated or general. Measure first, then size. Hibernation saves memory to disk so a slow-starting app resumes quickly.",
    "Basahin ang letra bilang pahiwatig: compute, memory, storage, accelerated o general. Sukatin muna bago pumili ng size. Sine-save ng hibernation ang memory sa disk para mabilis bumalik ang mabagal mag-start na app.",
    "In-memory databases point to memory optimised families.",
    "Hibernation needs an encrypted EBS root volume."),
  "lambda-event-sources-versions-aliases": t(
    "Group invocations into three: synchronous, asynchronous and polled from a queue or stream. Each retries differently. Publish versions and point an alias at them to shift traffic gradually.",
    "Hatiin sa tatlo ang invocation: synchronous, asynchronous at polled mula queue o stream. Iba-iba ang retry. Mag-publish ng versions at ituro ang alias para dahan-dahang ilipat ang traffic.",
    "Failed asynchronous events can go to a destination or dead-letter queue.",
    "Weighted aliases give canary releases."),
  "elastic-beanstalk-deployment-policies": t(
    "Picture the fleet during an update. All at once is fastest and causes downtime, rolling reduces capacity, rolling with extra batch keeps it, and immutable or blue/green give the safest rollback.",
    "Isipin ang fleet habang nag-a-update. All at once ang pinakamabilis pero may downtime, rolling ay nababawasan ang capacity, rolling with additional batch ay napapanatili, at immutable o blue/green ang pinakaligtas i-rollback.",
    "Zero downtime and quick rollback point to immutable or blue/green.",
    "Keep the database outside the Beanstalk environment so it survives environment changes."),
  "ec2-networking-eni-eip-efa": t(
    "The network interface is the instance's identity on the network and can move to another instance. Choose ENA for fast normal networking and EFA for tightly coupled HPC.",
    "Ang network interface ang pagkakakilanlan ng instance sa network at puwedeng ilipat sa iba. ENA para sa mabilis na karaniwang networking at EFA para sa tightly coupled na HPC.",
    "MPI or HPC with OS bypass points to EFA.",
    "Public IPv4 addresses, including Elastic IPs, are charged."),
  "compute-service-decision-guide": t(
    "Start at the most managed end and move down only when a requirement forces you: Lambda, then Fargate, then ECS or EKS on EC2, then plain EC2.",
    "Magsimula sa pinaka-managed at bumaba lang kapag pinipilit ng requirement: Lambda, Fargate, ECS o EKS sa EC2, saka plain EC2.",
    "Over 15 minutes rules out Lambda.",
    "Operating system control points to EC2."),
  "ec2-imdsv2-user-data-instance-hardening": t(
    "Credentials reach your code through the metadata service, so make it require a session token with IMDSv2. Treat user data as readable and never put secrets in it.",
    "Dumadaan sa metadata service ang credentials ng code mo, kaya i-require ang session token ng IMDSv2. Ituring na nababasa ang user data at huwag maglagay ng secrets.",
    "Stolen credentials through a web app flaw point to enforcing IMDSv2.",
    "Use instance roles and Session Manager instead of keys and open SSH."),
  "golden-ami-image-builder-pipelines": t(
    "Build the image once, test it, then stamp out identical servers. Patching becomes publishing a new image and refreshing the fleet instead of editing live machines.",
    "Buuin nang isang beses ang image, i-test, saka mag-launch ng magkakaparehong server. Ang patching ay paggawa ng bagong image at pag-refresh ng fleet, hindi pag-edit ng tumatakbong makina.",
    "Automated, tested images on a schedule points to EC2 Image Builder.",
    "Roll out a new AMI with a launch template version and instance refresh."),
  "ecs-networking-scaling-service-connect": t(
    "Treat networking, service scaling, capacity and deployment as four separate dials. When something fails, decide which dial is involved before changing anything.",
    "Ituring na apat na hiwalay na pihitan ang networking, service scaling, capacity at deployment. Kapag may problema, alamin muna kung alin bago may baguhin.",
    "The awsvpc network mode gives each task its own interface and security group.",
    "The deployment circuit breaker can roll back a failing release."),
  "eks-operations-scaling-networking-irsa": t(
    "Remember who runs what. AWS runs the control plane, you choose the nodes, pods take VPC addresses, and each service account should get its own role.",
    "Tandaan kung sino ang may hawak: AWS sa control plane, ikaw sa nodes, VPC address ang pods, at may sariling role dapat ang bawat service account.",
    "Pods scale with HPA. Nodes scale with Karpenter or Cluster Autoscaler.",
    "Running out of IP addresses is a classic VPC CNI problem."),
  "serverless-architecture-patterns-api-queue-events": t(
    "Learn a few shapes and reuse them: API to function to table, queue to absorb bursts, topic to fan out, bus to route events and a state machine to coordinate steps.",
    "Matuto ng ilang hugis at ulit-ulitin: API papuntang function at table, queue para sa biglang dami, topic para sa fan-out, event bus para sa routing, at state machine para sa mga hakbang.",
    "Anything slow behind an API should become asynchronous.",
    "Make consumers idempotent because messages can arrive more than once."),
};

import type { Lesson } from "@/lib/types";

export const deepDivesR: Lesson[] = [
  {
    id: "edge-compute-cloudfront-functions-lambda-edge",
    moduleId: "phase-4-networking",
    category: "Networking and Content Delivery",
    title: "Code at the Edge: CloudFront Functions vs Lambda@Edge",
    shortName: "Edge compute",
    tier: 2,
    domains: [2, 3],
    examImportance: "medium",
    oneLiner:
      "CloudFront Functions run tiny, very fast header and URL logic at edge locations, while Lambda@Edge runs heavier logic that can call other services and touch the origin side.",
    englishExplanation:
      "Both features let you change requests and responses as they pass through CloudFront, so users get a response without a long trip to your origin. The choice comes down to how heavy the work is and where in the request path it must run.\n\nA request has four points where code can run. Viewer request happens when CloudFront receives the request from the user. Origin request happens only on a cache miss, just before CloudFront calls the origin. Origin response happens when the origin replies. Viewer response happens just before CloudFront answers the user.\n\nCloudFront Functions are lightweight JavaScript functions that run in edge locations on the viewer request and viewer response events only. They finish in under a millisecond, scale to millions of requests per second and cost much less. They cannot make network calls or read the request body. Typical jobs are URL rewrites and redirects, adding security headers, normalising the cache key and checking a simple signed token. CloudFront KeyValueStore can supply lookup data to them.\n\nLambda@Edge runs Node.js or Python on all four events, in regional edge caches. It allows more memory and longer run times, can call other AWS services or external APIs, and can read the body. Use it to pick an origin based on a database lookup, resize images on a cache miss or perform authentication that needs a remote call. You author the function in us-east-1 and CloudFront replicates it.\n\nA useful rule: if the logic only needs what is already in the request and must be extremely fast and cheap, choose CloudFront Functions. If it needs the network, the body, more time or the origin events, choose Lambda@Edge. Putting logic on origin events means it runs only on cache misses, which saves invocations.",
    taglishExplanation:
      "Pareho silang nagbabago ng request at response habang dumadaan sa CloudFront para hindi na kailangang umabot sa origin. May apat na punto: viewer request (pagdating mula sa user), origin request (kapag cache miss lang, bago tawagin ang origin), origin response (sagot ng origin) at viewer response (bago sagutin ang user). Ang CloudFront Functions ay magaan na JavaScript sa edge locations, viewer events lang, wala pang isang millisecond, mura, at hindi kayang mag-network call o magbasa ng body. Gamit: URL rewrite, redirect, security headers, cache key. Ang Lambda@Edge ay Node.js o Python sa lahat ng apat na events, tumatakbo sa regional edge caches, puwedeng tumawag sa ibang services at magbasa ng body, at ginagawa sa us-east-1. Tuntunin: simple at napakabilis, CloudFront Functions. Kailangan ng network, body, mas mahabang oras o origin events, Lambda@Edge.",
    analogy:
      "A concert venue. CloudFront Functions are the staff at the door who check the ticket colour and stamp your hand in a second. Lambda@Edge is the help desk behind the door that can phone the box office, look up your booking and send you to a different entrance.",
    whyItExists:
      "Small changes such as redirects or header edits should not require a round trip to the origin, but some edge decisions need real computing power, so AWS offers two weights of edge code.",
    flow: "Viewer request -> cache check -> (miss) origin request -> origin -> origin response -> cache -> viewer response",
    withoutIt: [
      "Every redirect or header change would be handled by the origin",
      "Users far from the Region would wait for logic that could run nearby",
    ],
    bestUseCases: [
      "URL rewrites, redirects and security headers with CloudFront Functions",
      "Cache key normalisation to raise the cache hit ratio",
      "Choosing an origin dynamically with Lambda@Edge",
      "Resizing images on a cache miss with Lambda@Edge",
    ],
    poorUseCases: [
      "Calling a database from CloudFront Functions, which have no network access",
      "Using Lambda@Edge for a trivial header change at very high volume",
      "Long-running or heavy processing that belongs in the Region",
    ],
    alternatives: [
      { need: "Tiny, ultra-fast viewer-side logic", choose: "CloudFront Functions" },
      { need: "Network calls, body access or origin events", choose: "Lambda@Edge" },
      { need: "Block malicious web requests with rules", choose: "AWS WAF" },
      { need: "Only add standard security headers", choose: "CloudFront response headers policy" },
    ],
    keyFeatures: [
      "CloudFront Functions: JavaScript, viewer request and viewer response",
      "Lambda@Edge: Node.js and Python, all four events",
      "CloudFront Functions have no network or body access",
      "CloudFront KeyValueStore for lookup data",
      "Lambda@Edge functions are authored in us-east-1",
    ],
    availability:
      "Both run across the CloudFront network and scale automatically. Keep edge logic simple, because a faulty function affects every request that triggers it.",
    security:
      "Use edge code for header hardening and light token checks. Give Lambda@Edge an execution role with least privilege and keep secrets out of function code.",
    pricingLogic:
      "CloudFront Functions are billed per invocation at a low rate. Lambda@Edge is billed per request and duration and costs considerably more.",
    examKeywords: ["URL rewrite at the edge", "add security headers", "customize content close to users", "origin selection", "sub-millisecond"],
    examTraps: [
      "CloudFront Functions cannot make network calls or read the request body.",
      "Only Lambda@Edge can run on origin request and origin response.",
      "Viewer events run on every request. Origin events run only on cache misses.",
    ],
    architectureDiagram: `User --> [viewer request: CF Function] --> cache --miss--> [origin request: Lambda@Edge] --> Origin
User <-- [viewer response: CF Function] <-- cache <------- [origin response: Lambda@Edge] <--`,
    architectureCaption: "Four hook points, two weights of edge code.",
    mentorTip: "Ask two things: does it need the network, and does it need an origin event? A yes to either means Lambda@Edge.",
    teacherNotes: {
      english:
        "Picture the request travelling in and back out, with four doors along the way. CloudFront Functions can stand only at the two doors facing the user and can only use what is in their hands. Lambda@Edge can stand at all four doors and can make a phone call.",
      taglish:
        "Isipin ang request na pumapasok at lumalabas, may apat na pinto. Ang CloudFront Functions ay nasa dalawang pinto lang na nakaharap sa user at gamit lang ang hawak nila. Ang Lambda@Edge ay puwede sa apat na pinto at puwedeng tumawag sa iba.",
      proTips: [
        "Highest scale at lowest cost for simple rewrites points to CloudFront Functions.",
        "A call to DynamoDB or an external API at the edge points to Lambda@Edge.",
        "A better cache hit ratio often comes from normalising headers and query strings.",
      ],
    },
    questionIds: [
      "q-edge-compute-cloudfront-functions-lambda-edge-1",
      "q-edge-compute-cloudfront-functions-lambda-edge-2",
      "q-edge-compute-cloudfront-functions-lambda-edge-3",
    ],
  },
  {
    id: "s3-large-object-uploads-presigned-multipart",
    moduleId: "phase-3-storage",
    category: "Storage",
    title: "Getting Data Into S3: Presigned URLs, Multipart Upload and Transfer Acceleration",
    shortName: "S3 upload patterns",
    tier: 2,
    domains: [1, 3, 4],
    examImportance: "high",
    oneLiner:
      "Presigned URLs let clients upload or download directly without AWS credentials, multipart upload handles large files reliably, and Transfer Acceleration speeds up long-distance transfers.",
    englishExplanation:
      "A common weak design sends every upload through the application server, which then writes to S3. The server pays for bandwidth, memory and time. The better design lets the client talk to S3 directly while your application still decides who may do what.\n\nA presigned URL is a normal S3 URL with a signature and an expiry. Your backend, which has IAM permission, generates it for one object and one action such as PUT or GET. The client uses it without any AWS account, and the bucket stays private. The URL carries the permissions of whoever signed it. It can last at most seven days when signed with long-term credentials using Signature Version 4, and it stops working earlier if it was signed with temporary credentials that expire first. Keep the lifetime short.\n\nMultipart upload splits a large object into parts that are uploaded independently and in parallel. A failed part is retried alone. AWS recommends it above 100 MB, and it is required above 5 GB, which is the limit of a single PUT. Since December 2025 a single object can be as large as 50 TB. Incomplete uploads keep their stored parts and keep costing money, so add a lifecycle rule that aborts incomplete multipart uploads after a few days.\n\nS3 Transfer Acceleration routes data through CloudFront edge locations and then over the AWS network to the bucket. It helps when users are far from the bucket Region and the files are large. It costs extra per gigabyte. For downloads that many users repeat, put CloudFront in front of the bucket instead. Byte-range fetches are the download counterpart of multipart upload.\n\nThe three combine well: the backend authenticates the user, starts a multipart upload, returns presigned URLs for the parts, and the client uploads through the accelerated endpoint.",
    taglishExplanation:
      "Mahinang disenyo ang idaan ang bawat upload sa application server bago isulat sa S3, kasi ubos ang bandwidth at memory. Mas mainam na diretso ang client sa S3 pero ang app mo pa rin ang nagpapasya. Ang presigned URL ay S3 URL na may pirma at expiry: gumagawa ang backend para sa isang object at isang aksyon, at nagagamit ng client kahit walang AWS account, habang private pa rin ang bucket. Dala nito ang permissions ng pumirma. Hanggang pitong araw kapag long-term credentials, at mas maaga kung temporary credentials na nauna nang mag-expire. Ang multipart upload ay hinahati ang malaking file sa parts na sabay-sabay ina-upload at isa-isa ang retry. Recommended lampas 100 MB, required lampas 5 GB. Mula December 2025, hanggang 50 TB ang isang object. Maglagay ng lifecycle rule na nag-a-abort ng hindi natapos na multipart uploads para hindi tuloy ang bayad. Ang Transfer Acceleration ay dumadaan sa CloudFront edge locations para bumilis ang malayuang upload. Para sa paulit-ulit na download, CloudFront ang gamitin.",
    analogy:
      "A courier depot. A presigned URL is a one-time gate pass that lets a supplier drop one box at bay 4 before 5 pm, without giving them a staff badge. Multipart upload is shipping a large machine in numbered crates, so a lost crate is resent alone. Transfer Acceleration is a nearby collection point that sends the crates on by private express lane.",
    whyItExists:
      "Applications need clients to move large files securely and reliably without handing out credentials or routing every byte through their own servers.",
    flow: "Client asks backend -> backend checks the user -> returns presigned URL(s) -> client uploads parts directly to S3 -> complete upload -> S3 event triggers processing",
    withoutIt: [
      "Application servers would become the upload bottleneck",
      "A dropped connection would restart a huge upload from zero",
      "Teams might make buckets public to let users upload",
    ],
    bestUseCases: [
      "User photo and video uploads straight from browser or mobile",
      "Time-limited download links for paid or private files",
      "Reliable upload of multi-gigabyte files",
      "Global users uploading to a central bucket",
    ],
    poorUseCases: [
      "Making a bucket public so that clients can upload",
      "Long-lived presigned URLs shared widely",
      "Transfer Acceleration for users in the same Region as the bucket",
    ],
    alternatives: [
      { need: "Temporary access to one object without credentials", choose: "S3 presigned URL" },
      { need: "Private content for many files through a CDN", choose: "CloudFront signed cookies" },
      { need: "App users needing scoped AWS credentials", choose: "Cognito identity pool" },
      { need: "Partners using SFTP or FTPS", choose: "AWS Transfer Family" },
    ],
    keyFeatures: [
      "Presigned URL for a single object and action with expiry",
      "Multipart upload: recommended above 100 MB, required above 5 GB",
      "Up to 10,000 parts per multipart upload",
      "Lifecycle rule to abort incomplete multipart uploads",
      "Transfer Acceleration through edge locations",
      "Byte-range fetches for parallel downloads",
    ],
    availability:
      "Uploads go to a highly available regional service. Multipart retries make large transfers tolerant of network faults.",
    security:
      "Keep Block Public Access on, sign with a least-privilege role, use short expiry times, restrict content type or size where possible and encrypt with SSE-KMS.",
    pricingLogic:
      "You pay for requests and storage, including the parts of unfinished uploads. Transfer Acceleration adds a per-gigabyte charge.",
    examKeywords: ["upload directly to S3", "temporary access without credentials", "large file upload fails", "users around the world uploading", "incomplete multipart uploads"],
    examTraps: [
      "A presigned URL cannot grant more than the signer is allowed to do.",
      "A URL signed with temporary credentials expires when those credentials do.",
      "Unfinished multipart uploads are billed until aborted or completed.",
      "Transfer Acceleration speeds long-distance transfer. CloudFront is for repeated content delivery.",
    ],
    architectureDiagram: `Client --(1) ask--> API (IAM role) --(2) presigned part URLs--> Client
Client ==(3) parts in parallel, accelerate endpoint==> private S3 bucket
S3 --(4) event--> Lambda / SQS for processing`,
    architectureCaption: "The application authorizes, S3 does the heavy lifting.",
    mentorTip: "If the scenario complains that servers are overloaded by uploads, the answer is nearly always presigned URLs straight to S3.",
    teacherNotes: {
      english:
        "Separate the decision from the delivery. Your application decides who may upload, and S3 receives the bytes. Add multipart when files are big, and acceleration when users are far away.",
      taglish:
        "Paghiwalayin ang desisyon at ang paghahatid. Ang app ang nagpapasya kung sino ang puwedeng mag-upload, at ang S3 ang tumatanggap ng data. Magdagdag ng multipart kapag malaki ang file, at acceleration kapag malayo ang user.",
      proTips: [
        "Remember the pair 100 MB recommended and 5 GB required for multipart.",
        "Cost question about unexplained S3 storage may be abandoned multipart parts.",
        "Never choose a public bucket when a presigned URL solves the requirement.",
      ],
    },
    questionIds: [
      "q-s3-large-object-uploads-presigned-multipart-1",
      "q-s3-large-object-uploads-presigned-multipart-2",
      "q-s3-large-object-uploads-presigned-multipart-3",
    ],
  },
  {
    id: "iam-cross-account-roles-external-id",
    moduleId: "phase-1-iam",
    category: "Security, Identity, and Compliance",
    title: "Cross-Account Access: Roles, Resource Policies and the Confused Deputy",
    shortName: "Cross-account access",
    tier: 1,
    domains: [1],
    examImportance: "high",
    oneLiner:
      "Grant another account access with a role it can assume or with a resource-based policy, and protect third-party access with an external ID.",
    englishExplanation:
      "Never solve cross-account access by creating an IAM user and mailing access keys. There are two clean mechanisms.\n\nThe first is an IAM role. In the account that owns the resources you create a role with two policies. The trust policy says who may assume it, and the permissions policy says what it can do. In the other account, the caller needs permission to call sts:AssumeRole on that role. STS returns temporary credentials. While using the role, the caller has the role's permissions and not their original ones.\n\nThe second is a resource-based policy, supported by services such as S3, SQS, SNS, KMS and Lambda. The resource names the external principal directly. The caller keeps their own permissions at the same time, which matters when one job must read from their own bucket and write to yours. In both cases cross-account access needs an allow on both sides: the caller's identity policy and the owner's trust or resource policy. KMS-encrypted data also needs the key policy to allow the other account.\n\nWhen a third-party company assumes roles in many customers' accounts, a risk called the confused deputy appears: another customer could give the vendor your role ARN and trick it into acting on your resources. The fix is an external ID, a value the vendor assigns to you, required by a condition in your trust policy. When an AWS service acts on your behalf, use the aws:SourceArn or aws:SourceAccount condition for the same purpose.\n\nFor organisations, conditions such as aws:PrincipalOrgID allow any principal from your organisation without listing account numbers, and AWS Resource Access Manager shares resources such as subnets or transit gateways without any role switching. Human access across many accounts is better handled by IAM Identity Center.",
    taglishExplanation:
      "Huwag gumawa ng IAM user at ipadala ang access keys para sa cross-account access. Dalawa ang malinis na paraan. Una, IAM role: sa account na may-ari ng resources, may trust policy (sino ang puwedeng mag-assume) at permissions policy (ano ang magagawa). Kailangan din ng caller ng permiso para sa sts:AssumeRole. Habang gamit ang role, permissions ng role ang hawak, hindi ang dati. Pangalawa, resource-based policy (S3, SQS, SNS, KMS, Lambda): pinapangalanan ng resource ang external principal, at nananatili ang sariling permissions ng caller. Kailangang may allow sa magkabilang panig, at kung KMS-encrypted, pati key policy. Kapag third-party vendor ang nag-a-assume sa maraming customer, may panganib na confused deputy, at external ID ang solusyon sa trust policy. Kapag AWS service ang kumikilos para sa iyo, gamitin ang aws:SourceArn o aws:SourceAccount. Sa organization, aws:PrincipalOrgID, RAM para sa pag-share ng resources, at IAM Identity Center para sa mga tao.",
    analogy:
      "A building visit. A role is a visitor badge you collect at reception: while wearing it you can enter only what the badge allows. A resource policy is your name on one room's guest list, so you keep your own keys. The external ID is the booking reference that stops someone else sending the same contractor to your door.",
    whyItExists:
      "Companies use many accounts and outside vendors, and they need access that is temporary, auditable and cannot be hijacked.",
    flow: "Caller (account A) -> sts:AssumeRole on role in account B -> trust policy and external ID checked -> temporary credentials -> access allowed by the role's permissions policy",
    withoutIt: [
      "Long-lived access keys would be copied between companies",
      "A vendor could be tricked into using its access against the wrong customer",
    ],
    bestUseCases: [
      "Central security or audit account reading other accounts",
      "Third-party monitoring tools with a role and external ID",
      "Sharing one S3 bucket or SQS queue with another account via resource policy",
      "Organisation-wide access using aws:PrincipalOrgID",
    ],
    poorUseCases: [
      "Creating IAM users and sharing access keys",
      "Trusting an entire external account with broad permissions",
      "Omitting the external ID for a multi-customer vendor",
    ],
    alternatives: [
      { need: "Temporary access to resources in another account", choose: "IAM role with a trust policy" },
      { need: "Keep own permissions while accessing a shared resource", choose: "Resource-based policy" },
      { need: "Share subnets or a transit gateway across accounts", choose: "AWS Resource Access Manager" },
      { need: "Workforce sign-in across many accounts", choose: "IAM Identity Center" },
    ],
    keyFeatures: [
      "Trust policy plus permissions policy on a role",
      "STS temporary credentials",
      "Resource-based policies on S3, SQS, SNS, KMS and Lambda",
      "sts:ExternalId condition against the confused deputy",
      "aws:SourceArn and aws:SourceAccount for service principals",
      "aws:PrincipalOrgID for organisation-wide trust",
    ],
    availability:
      "IAM is global and STS offers Regional endpoints. Prefer Regional STS endpoints to reduce latency and dependence on one Region.",
    security:
      "Grant least privilege, require an external ID for vendors, require MFA for sensitive human roles and watch AssumeRole events in CloudTrail.",
    pricingLogic: "IAM roles, policies and STS calls have no extra charge.",
    examKeywords: ["third party needs access to our account", "confused deputy", "access resources in another account", "without sharing long-term credentials"],
    examTraps: [
      "Assuming a role replaces the caller's permissions for that session. A resource policy does not.",
      "Cross-account access needs an allow on both sides.",
      "The external ID guards against the confused deputy. It is not a password.",
      "Sharing KMS-encrypted objects also requires access to the key.",
    ],
    architectureDiagram: `Account A (caller)                     Account B (owner)
  identity policy: sts:AssumeRole  --->  role: trust policy (+ ExternalId)
  temporary credentials           <---  permissions policy --> S3 / DynamoDB
Alternative: resource policy on S3 / SQS / KMS naming account A`,
    architectureCaption: "Two doors into another account, both locked from both sides.",
    mentorTip: "Third party plus role means external ID. Need to use your own and their resources in one action means resource-based policy.",
    teacherNotes: {
      english:
        "Think of two signatures. Your account must let you ask, and the other account must agree to accept you. If a vendor is in the middle, add the external ID so nobody else can borrow that agreement.",
      taglish:
        "Isipin ang dalawang pirma. Dapat payagan ka ng account mo na humiling, at pumayag ang kabilang account na tanggapin ka. Kapag may vendor sa gitna, idagdag ang external ID para walang ibang makagamit ng kasunduan.",
      proTips: [
        "Look for the words third party or vendor, then check for external ID in the options.",
        "Answers that create IAM users with access keys are usually distractors.",
        "aws:PrincipalOrgID saves you from listing every account ID.",
      ],
    },
    questionIds: [
      "q-iam-cross-account-roles-external-id-1",
      "q-iam-cross-account-roles-external-id-2",
      "q-iam-cross-account-roles-external-id-3",
    ],
  },
  {
    id: "session-state-management-stateless-tiers",
    moduleId: "phase-12-resilience",
    category: "Resilience",
    title: "Where Session State Lives: Sticky Sessions, ElastiCache, DynamoDB and Tokens",
    shortName: "Session state",
    tier: 2,
    domains: [2, 3],
    examImportance: "high",
    oneLiner:
      "Move session state out of individual servers so any instance can serve any request and instances can be added or lost without logging users out.",
    englishExplanation:
      "If a web server keeps a user's session in its own memory or disk, that user depends on that one server. When Auto Scaling removes it, or it fails, the session is gone. Many exam scenarios describe users being logged out or losing carts after scaling. The cure is to make the web tier stateless.\n\nSticky sessions on an Application Load Balancer are the quick workaround. The load balancer sets a cookie and keeps sending the user to the same target. It needs little code change, but load can become uneven and the session is still lost if that target dies.\n\nAn external session store is the proper fix. ElastiCache with Redis OSS or Valkey gives sub-millisecond reads and supports replication with Multi-AZ failover. Memcached is simple but has no replication, so losing a node loses its sessions. DynamoDB is serverless and durable across three Availability Zones, and its time to live feature expires old sessions automatically. Choose ElastiCache when the lowest latency matters, and DynamoDB when you want durability and no servers to manage.\n\nA third approach is to keep no server-side session at all. The client holds a signed token, such as a JSON Web Token issued by a Cognito user pool, and sends it with each request. Any server can verify the signature. Tokens are hard to revoke before they expire, so keep lifetimes short.\n\nThe same idea applies to files. User uploads should go to S3, or to EFS when instances need a shared file system, never to the local disk of one instance. Once state is external, instances become disposable, health checks can replace them freely and Spot capacity becomes practical.",
    taglishExplanation:
      "Kapag nasa memory o disk ng isang web server ang session, nakadepende ang user sa server na iyon. Kapag inalis ng Auto Scaling o pumalya, wala na ang session, kaya naglo-logout ang users o nawawala ang cart. Gawing stateless ang web tier. Ang sticky sessions sa ALB ay mabilisang remedyo: cookie para sa iisang target, pero puwedeng hindi pantay ang load at nawawala pa rin kapag namatay ang target. Ang tamang ayos ay external session store. ElastiCache (Redis OSS o Valkey) ay napakabilis at may replication at Multi-AZ failover; ang Memcached ay walang replication. DynamoDB ay serverless, matibay sa tatlong AZ at may TTL para kusang mag-expire. Pangatlo, walang server-side session: hawak ng client ang signed token gaya ng JWT mula sa Cognito, pero mahirap bawiin bago mag-expire kaya maikli ang buhay. Pati files: S3 o EFS, hindi local disk.",
    analogy:
      "A restaurant order. If only your waiter remembers it, you wait when that waiter goes home. Write it on a ticket in the shared kitchen system and any waiter can serve you. A token is a receipt you carry yourself that any waiter can verify.",
    whyItExists:
      "Elastic and fault-tolerant tiers replace instances constantly, which only works when instances hold nothing that users cannot afford to lose.",
    flow: "Request -> load balancer -> any instance -> read session from shared store (or verify token) -> respond",
    withoutIt: [
      "Users are logged out when instances scale in or fail",
      "Load stays uneven because users are pinned to servers",
      "Deployments disrupt active sessions",
    ],
    bestUseCases: [
      "ElastiCache for fast session lookups in busy web apps",
      "DynamoDB with TTL for serverless session storage",
      "Signed tokens for stateless APIs",
      "S3 or EFS for uploaded files",
    ],
    poorUseCases: [
      "Sessions on instance store or local memory behind Auto Scaling",
      "Relying on sticky sessions for resilience",
      "Storing large files in a session cache",
    ],
    alternatives: [
      { need: "Fastest shared session store with failover", choose: "ElastiCache (Redis OSS or Valkey) Multi-AZ" },
      { need: "Serverless, durable session store", choose: "DynamoDB with TTL" },
      { need: "No server-side session", choose: "Signed tokens from Cognito" },
      { need: "No code change, short term", choose: "ALB sticky sessions" },
    ],
    keyFeatures: [
      "ALB cookie-based stickiness",
      "ElastiCache replication with automatic failover",
      "DynamoDB time to live",
      "Signed tokens verified by any server",
      "Shared files in S3 or EFS",
    ],
    availability:
      "Run the session store across multiple AZs. DynamoDB does this by default. ElastiCache needs replicas and Multi-AZ failover.",
    security:
      "Encrypt session data in transit and at rest, set short expiries, mark cookies secure and HttpOnly and never put secrets inside a readable token.",
    pricingLogic:
      "Sticky sessions cost nothing extra. ElastiCache bills for nodes or serverless usage. DynamoDB bills for requests and storage.",
    examKeywords: ["users are logged out", "stateless web tier", "shopping cart lost", "shared session store"],
    examTraps: [
      "Sticky sessions do not preserve a session when the target fails.",
      "Memcached has no replication or failover.",
      "TTL deletion in DynamoDB is not instant, so also check expiry in code.",
    ],
    architectureDiagram: `Users --> ALB --> [EC2][EC2][EC2]  (stateless, Auto Scaling, 3 AZs)
                      |        |
             ElastiCache / DynamoDB (sessions)     S3 / EFS (files)`,
    architectureCaption: "State moves out so servers can come and go.",
    mentorTip: "When the question says least code change, sticky sessions may win. When it says resilient or scalable, externalise the state.",
    teacherNotes: {
      english:
        "Ask what would be lost if one server vanished right now. Anything on that list is state, and it belongs in a shared service. Once the list is empty, scaling and healing become easy.",
      taglish:
        "Itanong: ano ang mawawala kung biglang maglaho ang isang server ngayon? Ang nasa listahan ay state at dapat nasa shared na service. Kapag wala nang laman ang listahan, madali na ang scaling at healing.",
      proTips: [
        "Resilient session answers name ElastiCache or DynamoDB, not stickiness.",
        "Need replication and failover means Redis OSS or Valkey, not Memcached.",
        "Uploaded files on local disk are a hidden form of state.",
      ],
    },
    questionIds: [
      "q-session-state-management-stateless-tiers-1",
      "q-session-state-management-stateless-tiers-2",
      "q-session-state-management-stateless-tiers-3",
    ],
  },
  {
    id: "az-resilience-static-stability-zonal-shift",
    moduleId: "phase-12-resilience",
    category: "Resilience",
    title: "Surviving an Availability Zone Failure: Capacity Math, Static Stability and Zonal Shift",
    shortName: "AZ failure design",
    tier: 2,
    domains: [2, 4],
    examImportance: "high",
    oneLiner:
      "Pre-provision enough capacity in the remaining zones to carry full load when one fails, and be able to move traffic away from an impaired zone.",
    englishExplanation:
      "Running in several Availability Zones is not enough on its own. The question is whether the zones that survive can carry the whole load. Suppose an application needs six instances to serve peak traffic. With two zones, surviving the loss of one requires six in each, twelve in total. With three zones, three in each is enough, nine in total, because the two survivors together provide six. More zones reduce the spare capacity you pay for.\n\nThis idea is called static stability: the system keeps working during a failure without needing to create anything new. Relying on Auto Scaling to launch replacements during a zone event is weaker, because launching takes time, depends on control plane actions and competes with everyone else for capacity. Auto Scaling remains useful to restore the target afterwards.\n\nRemove cross-zone dependencies too. Use one NAT gateway per zone with each private subnet routing to its local gateway. Use RDS Multi-AZ so a standby can take over, and spread cache replicas across zones. Make clients retry with backoff and reconnect after a database failover, using the DNS endpoint rather than a stored IP address.\n\nSometimes a zone is impaired without failing cleanly, with slow or erroring responses that health checks may miss. Amazon Application Recovery Controller offers zonal shift, which moves traffic for a supported resource such as a load balancer away from one zone for a limited time. Zonal autoshift lets AWS do this for you when it detects a problem. Both only help if the other zones already have enough capacity.\n\nTest the design. AWS Fault Injection Service can simulate failures such as a zone power interruption, so you learn the weak points before a real event does.",
    taglishExplanation:
      "Hindi sapat na maraming AZ lang. Ang tanong: kaya ba ng natitirang AZ ang buong load? Kung anim na instance ang kailangan sa peak: sa dalawang AZ, anim bawat isa, labindalawa lahat; sa tatlong AZ, tatlo bawat isa, siyam lahat, dahil anim pa rin ang dalawang natira. Static stability ang tawag: gumagana habang may failure nang walang kailangang gawing bago. Mahina ang umasa sa Auto Scaling habang nagkakaproblema ang AZ dahil matagal maglunsad at nag-aagawan sa capacity. Alisin din ang cross-AZ dependency: isang NAT gateway kada AZ, RDS Multi-AZ, cache replicas sa maraming AZ, at retry gamit ang DNS endpoint. Kapag mabagal at palyado ang AZ pero hindi tuluyang patay, ang zonal shift ng Amazon Application Recovery Controller ang naglilipat ng traffic palayo, at ang zonal autoshift ay AWS na ang gagawa. Subukan gamit ang AWS Fault Injection Service.",
    analogy:
      "A bridge with three lanes each strong enough that two can carry rush hour. If one lane closes, traffic still flows without waiting for a new lane to be built. Zonal shift is the sign that moves cars out of the lane with the pothole.",
    whyItExists:
      "Zone problems are rare but real, and designs that depend on reacting during the event often fail at the worst moment.",
    flow: "Zone impaired -> health checks and/or zonal shift remove it -> remaining zones already hold enough capacity -> database fails over -> restore capacity later",
    withoutIt: [
      "Surviving zones become overloaded and fail next",
      "Recovery waits on new instances launching during the event",
      "A single NAT gateway takes down outbound access for every zone",
    ],
    bestUseCases: [
      "Critical web tiers that must hold full performance through a zone loss",
      "Three-zone designs to reduce spare capacity cost",
      "Zonal shift for gray failures",
      "Fault Injection Service game days",
    ],
    poorUseCases: [
      "Sizing each zone so that losing one halves capacity on a critical system",
      "Sharing one NAT gateway across zones",
      "Overprovisioning a non-critical batch system that can simply wait",
    ],
    alternatives: [
      { need: "Move traffic away from one impaired zone", choose: "Application Recovery Controller zonal shift" },
      { need: "Survive a whole Region failure", choose: "Multi-Region design with Route 53 failover" },
      { need: "Simulate failures safely", choose: "AWS Fault Injection Service" },
    ],
    keyFeatures: [
      "Static stability through pre-provisioned capacity",
      "Capacity per zone = peak need divided by (zones - 1)",
      "One NAT gateway per zone",
      "Zonal shift and zonal autoshift",
      "Fault Injection Service experiments",
    ],
    availability:
      "This lesson is about availability: design for N+1 at the zone level and keep recovery independent of control plane actions.",
    security:
      "Restrict who can start a zonal shift or run fault experiments, and add stop conditions with CloudWatch alarms.",
    pricingLogic:
      "Spare capacity costs money. Three zones need 150 percent of peak capacity, two zones need 200 percent. Cross-zone data transfer may also add cost.",
    examKeywords: ["maintain full performance if an AZ fails", "minimum number of instances", "static stability", "impaired Availability Zone"],
    examTraps: [
      "Multi-AZ does not mean the survivors can carry full load.",
      "Read the requirement: full capacity during failure is different from merely staying available.",
      "Zonal shift does not add capacity.",
    ],
    architectureDiagram: `Need 6 at peak
2 AZs:  [6] [6]       = 12  (200%)
3 AZs:  [3] [3] [3]   =  9  (150%)
Lose any one zone --> 6 still running`,
    architectureCaption: "More zones, less idle spare capacity.",
    mentorTip: "For minimum-instance questions, divide the requirement by one less than the number of zones, then multiply by the number of zones.",
    teacherNotes: {
      english:
        "Do the arithmetic as if one zone is already gone. Whatever remains must meet the requirement on its own. That single habit solves every capacity question of this type.",
      taglish:
        "Magkuwenta na parang wala na ang isang AZ. Ang natira ang dapat umabot sa requirement nang mag-isa. Iyan lang ang kailangan para masagot ang ganitong capacity questions.",
      proTips: [
        "Need 6 with 3 zones means 9. Need 6 with 2 zones means 12.",
        "Fault tolerant wording usually requires capacity already running.",
        "Check NAT gateways and databases for single-zone dependencies.",
      ],
    },
    questionIds: [
      "q-az-resilience-static-stability-zonal-shift-1",
      "q-az-resilience-static-stability-zonal-shift-2",
      "q-az-resilience-static-stability-zonal-shift-3",
    ],
  },
  {
    id: "ransomware-data-protection-immutable-backups",
    moduleId: "phase-8-security",
    category: "Security, Identity, and Compliance",
    title: "Protecting Data From Deletion and Ransomware: Versioning, Object Lock and Vault Lock",
    shortName: "Immutable backups",
    tier: 2,
    domains: [1, 2],
    examImportance: "high",
    oneLiner:
      "Layer versioning, write-once locks, isolated backup copies and guardrails so that a mistake or an attacker with credentials cannot destroy your data.",
    englishExplanation:
      "Encryption keeps data secret, but it does not stop someone who has permission from deleting or overwriting it. Protection against deletion needs its own layers.\n\nIn S3, versioning keeps earlier versions, so an overwrite or a simple delete can be undone. A delete only adds a delete marker, although someone with permission can still delete specific versions. MFA Delete adds a second factor for permanently deleting versions or changing the versioning state, and only the bucket owner's root user can enable it.\n\nS3 Object Lock enforces write once, read many. It works with versioning. In governance mode, users with a special permission can override the lock. In compliance mode, nobody, including the root user, can delete or shorten the retention until it expires. A legal hold blocks deletion with no end date until it is removed.\n\nFor backups across services, AWS Backup Vault Lock applies the same idea to recovery points, again with a governance style and a compliance style. Copying backups to another account, ideally one that few people can access, means that compromising the production account does not reach the copies. Cross-Region copies also protect against a Regional problem. AWS Backup offers logically air-gapped vaults for further isolation.\n\nAdd guardrails around it all. Service control policies can deny deleting backups or disabling versioning in member accounts. GuardDuty detects suspicious activity, CloudTrail records it, and KMS key deletion has a mandatory waiting period that gives you time to cancel. Finally, restore regularly. A backup you have never restored is only a hope. Recovery point objective sets how often you back up, and recovery time objective sets how fast the restore must be.",
    taglishExplanation:
      "Ang encryption ay nagtatago ng data pero hindi pumipigil sa may permiso na magbura. Kailangan ng patong-patong na proteksyon. Versioning sa S3 ay nagtatago ng lumang bersyon; delete marker lang ang idinadagdag ng simpleng delete. MFA Delete ay dagdag na factor, at root user lang ng bucket owner ang makaka-enable. Object Lock ay write once, read many: governance mode puwedeng i-override ng may espesyal na permiso; compliance mode walang makakabura, pati root, hanggang matapos ang retention; legal hold walang takdang petsa hanggang alisin. AWS Backup Vault Lock ay ganito rin para sa recovery points. Kopyahin ang backup sa ibang account at Region. SCP para ipagbawal ang pagbura, GuardDuty at CloudTrail para sa detection, at may waiting period ang pagbura ng KMS key. Mag-test ng restore: RPO ang nagtatakda kung gaano kadalas mag-backup, RTO kung gaano kabilis mag-restore.",
    analogy:
      "A museum. Versioning keeps photographs of every past arrangement. Object Lock is a sealed display case on a timer that even the director cannot open. A cross-account copy is a duplicate collection kept in another building with different keys.",
    whyItExists:
      "Attackers and honest mistakes both use valid permissions, so some data must be protected even from administrators.",
    flow: "Write -> versioned object -> lock with retention -> backup -> copy to isolated account and Region -> test restore",
    withoutIt: [
      "One stolen administrator credential could delete data and backups together",
      "Overwritten files could not be recovered",
      "Compliance retention could not be proven",
    ],
    bestUseCases: [
      "Regulatory records that must not be altered for years",
      "Ransomware-resistant backups in a separate account",
      "Recovering from accidental deletes with versioning",
      "Legal holds during investigations",
    ],
    poorUseCases: [
      "Relying on encryption alone to prevent deletion",
      "Compliance mode on test data you may need to remove",
      "Keeping the only backup in the same account as production",
    ],
    alternatives: [
      { need: "Undo accidental overwrite or delete", choose: "S3 Versioning" },
      { need: "Nobody may delete for a fixed period", choose: "Object Lock in compliance mode" },
      { need: "Immutable backups across many services", choose: "AWS Backup Vault Lock" },
      { need: "Block risky actions across accounts", choose: "Service control policies" },
    ],
    keyFeatures: [
      "S3 Versioning and delete markers",
      "MFA Delete enabled by the root user",
      "Object Lock: governance, compliance and legal hold",
      "AWS Backup Vault Lock and cross-account, cross-Region copies",
      "SCP guardrails and KMS key deletion waiting period",
    ],
    availability:
      "Cross-Region copies and replication keep data reachable if a Region has problems. Replication alone is not a backup, since bad writes can be copied too.",
    security:
      "Separate the backup account, restrict who administers it, require MFA, monitor with CloudTrail and GuardDuty and protect KMS keys.",
    pricingLogic:
      "Old versions and locked objects keep consuming storage. Use lifecycle rules to move noncurrent versions to colder classes. Copies add storage and transfer charges.",
    examKeywords: ["cannot be deleted even by root", "WORM", "ransomware", "accidental deletion", "immutable backups"],
    examTraps: [
      "Compliance mode cannot be bypassed. Governance mode can, with permission.",
      "Replication is not a substitute for versioned or locked backups.",
      "Encryption does not stop deletion.",
    ],
    architectureDiagram: `Prod account: S3 (versioning + Object Lock)  RDS/EBS --> Backup vault
                                                  |
                                   copy --> Backup account, other Region (Vault Lock)
SCP: deny delete of backups / versioning changes`,
    architectureCaption: "Several independent locks, in more than one account.",
    mentorTip: "Even the root user cannot delete means compliance mode. Authorised users may override means governance mode.",
    teacherNotes: {
      english:
        "Assume the attacker already has an administrator's credentials, then ask what still survives. Locks that nobody can override and copies in an account they cannot reach are what survive.",
      taglish:
        "Ipagpalagay na hawak na ng attacker ang admin credentials, saka itanong kung ano ang matitira. Ang mga lock na walang makaka-override at kopya sa account na hindi nila abot ang matitira.",
      proTips: [
        "Read carefully for the word root. It usually decides between the two lock modes.",
        "Cross-account copies answer the compromised-account scenario.",
        "Always pair backup answers with the stated RPO and RTO.",
      ],
    },
    questionIds: [
      "q-ransomware-data-protection-immutable-backups-1",
      "q-ransomware-data-protection-immutable-backups-2",
      "q-ransomware-data-protection-immutable-backups-3",
    ],
  },
];

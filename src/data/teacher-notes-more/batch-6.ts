import type { TeacherNotes } from "@/lib/types";
import { t } from "./helper";

// Remaining services and exam mastery
export const batch6: Record<string, TeacherNotes> = {
  "aws-amplify": t(
    "Amplify is the fast lane for front-end developers: hosting, sign-in, data and deployment from a repository without assembling each service by hand.",
    "Mabilis na daan ang Amplify para sa front-end developers: hosting, sign-in, data at deployment mula sa repository nang hindi isa-isang binubuo ang services.",
    "Build and host a web or mobile app quickly points to Amplify.",
    "Detailed infrastructure control calls for CloudFormation or CDK."),
  "aws-device-farm": t(
    "Emulators lie sometimes. Device Farm runs your tests on real phones and browsers so you see what users will see.",
    "Minsan nagkakamali ang emulators. Pinapatakbo ng Device Farm ang tests sa totoong phone at browser para makita ang makikita ng users.",
    "Test on real mobile devices points to Device Farm.",
    "It is for testing, not for monitoring production."),
  "amazon-comprehend": t(
    "Give Comprehend text and ask what it means: is it positive, who and what is mentioned, which language, and does it contain personal data.",
    "Bigyan ng text ang Comprehend at itanong ang kahulugan: positibo ba, sino at ano ang binanggit, anong wika, at may personal data ba.",
    "Sentiment analysis of reviews points to Comprehend.",
    "Speech must be transcribed to text first."),
  "amazon-lex": t(
    "Lex understands what a person wants, called an intent, and collects the details needed, called slots. Lambda usually does the real work.",
    "Inuunawa ng Lex ang gusto ng tao (intent) at kinukuha ang kailangang detalye (slots). Lambda karaniwan ang gumagawa ng totoong trabaho.",
    "Chatbot or voice bot points to Lex.",
    "Contact centre integration commonly pairs it with Amazon Connect."),
  "amazon-polly": t(
    "Polly is the voice. Text goes in and spoken audio comes out, with controls for pronunciation.",
    "Ang Polly ang boses. Papasok ang text at lalabas ang audio, may kontrol sa pagbigkas.",
    "Text to speech points to Polly.",
    "Do not confuse it with Transcribe, which goes the other way."),
  "amazon-rekognition": t(
    "Rekognition looks at pictures and video and tells you what is there. Think moderation, face comparison and object detection without training a model.",
    "Tinitingnan ng Rekognition ang larawan at video at sinasabi kung ano ang naroon. Isipin ang moderation, paghahambing ng mukha at object detection nang walang training.",
    "Detect unsafe images in uploads points to Rekognition.",
    "Pulling fields from documents is Textract."),
  "amazon-sagemaker-ai": t(
    "Choose SageMaker when you have your own data and a problem no ready-made service solves. It covers the whole model life cycle and asks for more skill.",
    "SageMaker kapag may sarili kang data at problemang walang handang service. Sakop nito ang buong life cycle ng model at mas mataas ang kasanayang kailangan.",
    "Custom model training and hosting points to SageMaker.",
    "No ML expertise usually points to a prebuilt service instead."),
  "amazon-textract": t(
    "Textract does more than read letters. It keeps the structure, so you get which value belongs to which field and which cell is in which row.",
    "Higit sa pagbasa ng letra ang Textract. Napapanatili ang istruktura kaya alam kung aling value ang sa aling field at aling cell ang nasa aling row.",
    "Extract data from forms and invoices points to Textract.",
    "Chain it with Comprehend to understand the extracted text."),
  "amazon-transcribe": t(
    "Transcribe is the ears. Audio becomes text, which you can then search, analyse or translate.",
    "Ang Transcribe ang tainga. Nagiging text ang audio na puwedeng hanapin, suriin o isalin.",
    "Speech to text or call transcripts point to Transcribe.",
    "It can redact personal information from transcripts."),
  "amazon-translate": t(
    "Translate turns text from one language into another through an API. For spoken input, put Transcribe in front of it.",
    "Isinasalin ng Translate ang text mula sa isang wika papunta sa iba gamit ang API. Kung boses ang input, lagyan ng Transcribe sa unahan.",
    "Localise content on demand points to Translate.",
    "Custom terminology keeps brand names consistent."),
  "amazon-elastic-transcoder": t(
    "Treat this as retired. AWS ended Elastic Transcoder in late 2025, and AWS Elemental MediaConvert is the service to choose for converting video.",
    "Ituring na retirado na. Tinapos ng AWS ang Elastic Transcoder noong huling bahagi ng 2025, at AWS Elemental MediaConvert ang piliin sa pag-convert ng video.",
    "File-based video conversion today means MediaConvert.",
    "Recognise the old name in older material."),
  "amazon-kinesis-video-streams": t(
    "This is the intake pipe for live video from many devices. It stores and indexes the stream so applications and ML services can consume it.",
    "Tubo ito na tumatanggap ng live video mula sa maraming device. Iniimbak at ini-index ang stream para magamit ng apps at ML services.",
    "Ingest camera video for analysis points to Kinesis Video Streams.",
    "Kinesis Data Streams is for data records, not video."),
  "aws-cli": t(
    "The CLI does what the console does, but repeatably. On EC2 give it a role and it picks up temporary credentials by itself.",
    "Ginagawa ng CLI ang kaya ng console pero paulit-ulit nang eksakto. Sa EC2, bigyan ng role at kusa nitong kukunin ang temporary credentials.",
    "Never store access keys on an instance when a role will do.",
    "Named profiles help you work with several accounts."),
  "aws-management-console": t(
    "The console is great for learning and looking. For anything you must repeat or audit, move to infrastructure as code.",
    "Maganda ang console sa pag-aaral at pagtingin. Kapag kailangang ulitin o i-audit, lumipat sa infrastructure as code.",
    "The console, CLI and SDKs all call the same AWS APIs.",
    "Protect console sign-in with MFA."),
  "aws-health-dashboard": t(
    "When something breaks, first ask whether it is you or AWS. The Health Dashboard shows service events and the ones that affect your own resources.",
    "Kapag may sira, itanong muna kung ikaw ba o AWS. Ipinapakita ng Health Dashboard ang service events at ang mga tumatama sa sarili mong resources.",
    "Automate reactions to scheduled maintenance with EventBridge.",
    "Account-specific events are the key difference from a public status page."),
  "aws-license-manager": t(
    "Software licences have rules about cores and sockets. License Manager counts usage and can stop launches that would break them.",
    "May patakaran sa cores at sockets ang software licences. Binibilang ng License Manager ang gamit at kayang pigilan ang launch na lalabag.",
    "Track bring-your-own-licence usage points to License Manager.",
    "Per-socket licensing often also needs Dedicated Hosts."),
  "amazon-managed-grafana": t(
    "Grafana is the glass you look through. It builds dashboards over many data sources, and AWS runs it for you.",
    "Ang Grafana ang salaming tinitingnan mo. Gumagawa ng dashboards mula sa maraming data source, at AWS ang nagpapatakbo.",
    "Existing Grafana dashboards point to Amazon Managed Grafana.",
    "It visualises data. It does not store the metrics."),
  "amazon-managed-service-for-prometheus": t(
    "Prometheus collects and stores container metrics and is queried with PromQL. The managed service removes the work of scaling that storage.",
    "Kinokolekta at iniimbak ng Prometheus ang container metrics at kini-query gamit ang PromQL. Inaalis ng managed service ang trabaho ng pag-scale ng storage.",
    "PromQL or existing Prometheus monitoring points here.",
    "Pair it with Managed Grafana for dashboards."),
  "aws-well-architected-tool": t(
    "It is a structured self-review. You answer questions about a workload and get a list of risks ranked so you can plan improvements.",
    "Isa itong organisadong self-review. Sasagutin mo ang mga tanong tungkol sa workload at makakakuha ng listahan ng risks na may ranggo para maplano ang pag-ayos.",
    "Review a workload against best practices points to this tool.",
    "Automated account checks are Trusted Advisor."),
  "api-gateway-types-throttling": t(
    "Decide in order: API type, endpoint type, authorizer and then limits. Throttled callers receive a 429, so clients should back off and retry.",
    "Magpasya ayon sa ayos: API type, endpoint type, authorizer, saka limits. Nakakatanggap ng 429 ang na-throttle kaya dapat mag-back off at mag-retry ang client.",
    "Usage plans and API keys need a REST API.",
    "HTTP APIs are cheaper and simpler when their features are enough."),
  "aws-appsync": t(
    "With GraphQL the client asks for exactly the fields it wants from one endpoint. AppSync adds real-time subscriptions on top.",
    "Sa GraphQL, eksaktong fields na gusto ang hinihingi ng client sa iisang endpoint. Dagdag ng AppSync ang real-time subscriptions.",
    "GraphQL in the question points to AppSync.",
    "One request combining several data sources is a strong clue."),
  "amazon-pinpoint": t(
    "Learn it for recognition only. Pinpoint support ended in October 2026. For email think of Amazon SES, and for notifications think of SNS or AWS End User Messaging.",
    "Pangkilala na lang ito. Natapos ang suporta ng Pinpoint noong October 2026. Sa email, Amazon SES, at sa notifications, SNS o AWS End User Messaging.",
    "Do not choose retired services in new designs.",
    "Older questions may describe campaign messaging with Pinpoint."),
  "amazon-forecast": t(
    "Forecast predicted future values from historical time series. It is closed to new customers, so know the use case and expect SageMaker based answers in current designs.",
    "Hinuhulaan ng Forecast ang susunod na value mula sa nakaraang time series. Sarado na sa bagong customer, kaya alamin ang use case at asahang SageMaker ang sagot sa kasalukuyang disenyo.",
    "Demand forecasting is the classic phrase.",
    "Check service availability before recommending it."),
  "amazon-fraud-detector": t(
    "It scored online events for fraud using your history plus rules. It is closed to new customers, so recognise it and look at SageMaker or partner options for new work.",
    "Nagbibigay ito ng fraud score sa online events gamit ang history at rules. Sarado na sa bagong customer, kaya kilalanin at tumingin sa SageMaker o partner options sa bagong gawain.",
    "Online payment or account sign-up fraud is the classic phrase.",
    "GuardDuty protects AWS accounts, not your business transactions."),
  "amazon-kendra": t(
    "Keyword search returns documents with matching words. Kendra tries to answer the question asked, across your company repositories.",
    "Documents na may tugmang salita ang ibinabalik ng keyword search. Sinusubukan ng Kendra na sagutin ang mismong tanong mula sa mga repository ng kumpanya.",
    "Natural language search over internal documents points to Kendra.",
    "General full-text and log search is OpenSearch."),
  "scenario-drill-domain-1": t(
    "In security scenarios, find who needs access to what and through which path. Then pick the option that grants the least and stores no long-term secrets.",
    "Sa security scenarios, hanapin kung sino ang kailangan ng access sa ano at saan dadaan. Saka piliin ang option na pinakakaunti ang ibinibigay at walang nakaimbak na long-term secret.",
    "Prefer roles and temporary credentials.",
    "Private paths beat public ones when both work."),
  "scenario-drill-domain-2": t(
    "In resilience scenarios, name what fails and how long you may be down. The answer must survive exactly that failure within that time.",
    "Sa resilience scenarios, pangalanan kung ano ang papalya at gaano katagal puwedeng down. Dapat makaligtas ang sagot sa mismong pagpalyang iyon sa loob ng oras.",
    "AZ failure and Region failure need different designs.",
    "Decoupling with queues absorbs downstream failures."),
  "scenario-drill-domain-3": t(
    "In performance scenarios, find the bottleneck first. Then pick the change that targets that layer: caching, scaling, better storage or a closer location.",
    "Sa performance scenarios, hanapin muna ang bottleneck. Saka piliin ang pagbabagong tumatama sa layer na iyon: caching, scaling, mas mahusay na storage o mas malapit na lokasyon.",
    "Read heavy points to caching or replicas.",
    "Global latency points to edge services."),
  "scenario-drill-domain-4": t(
    "In cost scenarios, first discard options that break a requirement. Among the survivors choose the cheapest, including the cost of running it.",
    "Sa cost scenarios, alisin muna ang lumalabag sa requirement. Sa natira, piliin ang pinakamura, kasama ang gastos ng pagpapatakbo.",
    "Match purchase options to usage patterns.",
    "Data transfer and idle resources are common hidden costs."),
  "ai-ml-service-selection-decision-guide": t(
    "Name the input and the output you want. That pair almost always identifies the prebuilt service. Go to Bedrock for generative tasks and SageMaker for custom models.",
    "Pangalanan ang input at gustong output. Halos laging tinutukoy ng pares na iyon ang prebuilt service. Bedrock sa generative na gawain at SageMaker sa custom models.",
    "Least effort answers favour prebuilt services.",
    "Image, document, text, audio: match each to its service."),
  "memory-techniques-for-aws-exam": t(
    "Test yourself before you feel ready. The effort of pulling an answer out of memory is what makes it stay, so close the page and explain it.",
    "Subukin ang sarili bago ka pa makaramdam na handa. Ang hirap ng paghugot sa memorya ang nagpapatagal nito, kaya isara ang page at ipaliwanag.",
    "Review after one day, three days and a week.",
    "Turn every wrong answer into a flashcard."),
  "exam-cram-sheet-look-alikes-and-numbers": t(
    "Use this for the final review, not for first learning. Cover one side of each pair and say the difference aloud.",
    "Panghuling review ito, hindi unang pag-aaral. Takpan ang isang panig ng bawat pares at sabihin nang malakas ang pagkakaiba.",
    "Recheck limits close to your exam date, because AWS changes them.",
    "Sleep matters more than one extra late-night pass."),
  "keyword-recognition": t(
    "Keywords point you in a direction, but they are not proof. Confirm that the service also meets every other requirement in the question.",
    "Direksyon ang itinuturo ng keywords pero hindi patunay. Tiyaking natutugunan din ng service ang lahat ng iba pang requirement sa tanong.",
    "Collect your own keyword list from wrong answers.",
    "Watch for a keyword planted to attract you to a distractor."),
  "eliminating-distractors": t(
    "Ask each option what requirement it breaks. A single broken requirement is enough to remove it, however attractive the rest sounds.",
    "Tanungin ang bawat option kung aling requirement ang nilalabag. Isang paglabag lang, tanggal na, gaano man kaganda ang iba.",
    "Options needing custom scripts often lose to a managed feature.",
    "Beware of options that solve a different problem well."),
  "timed-mini-exams": t(
    "Train pace as well as knowledge. About two minutes a question is your budget, and practising under a clock removes the surprise.",
    "Sanayin ang bilis at hindi lang kaalaman. Mga dalawang minuto bawat tanong ang budget, at inaalis ng practice na may orasan ang pagkabigla.",
    "Review every explanation, including for correct guesses.",
    "Track weak domains and revisit those lessons."),
  "full-mock-exam": t(
    "Sit it like the real thing: one sitting, no notes, no pausing. Your score matters less than the list of reasons you lost marks.",
    "Gawin na parang totoo: isang upuan, walang notes, walang pause. Mas mahalaga kaysa score ang listahan ng dahilan kung bakit ka nabawasan.",
    "Aim to score comfortably above the pass mark more than once.",
    "Check the current official exam guide for format before booking."),
};

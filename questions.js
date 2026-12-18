/*
 * AWS Certified Cloud Practitioner practice question bank.
 * Questions and options are taken from AWS-Certified-Cloud-Practitioner.pdf
 * (454 questions: Topic 1 Q1-241, Topic 2 Q1-213; "source" gives the
 * original number). The PDF had no answer key, so the answers, domains and
 * explanations were added separately. The questions date from 2020, so some
 * service names are older; explanations give current names where they changed.
 *
 * Questions 455-581 (source "X-Q1" to "X-Q127") are an extra batch written for
 * the current CLF-C02 exam guide. They cover topics the PDF misses, such as
 * AWS CAF, migration strategies, Savings Plans, AI/ML and generative AI
 * services, newer security services, and current Support plans.
 *
 * Format (one object per question):
 *   id          unique number, numbered continuously
 *   domain      "Cloud Concepts" | "Security and Compliance" |
 *               "Cloud Technology and Services" | "Billing, Pricing, and Support"
 *   type        "single" or "multiple"
 *   question    the question stem (the app adds the "Choose TWO" badge itself)
 *   options     answer options
 *   answer      zero-based indexes of the correct options
 *   explanation why the answer is right and why each distractor is wrong
 *   service     related AWS service or concept
 *   source      original topic and question number in the PDF, or "X-Qn" for
 *               the extra batch
 */
const QUESTIONS = [
  {
    "id": 1,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the shared responsibility model, which of the following is the customer responsible for?",
    "options": [
      "Ensuring that disk drives are wiped after use.",
      "Ensuring that firmware is updated on hardware devices.",
      "Ensuring that data is encrypted at rest.",
      "Ensuring that network cables are category six or higher."
    ],
    "answer": [
      2
    ],
    "explanation": "Under the shared responsibility model, AWS secures the cloud itself (hardware, facilities, network), while the customer secures what they put in the cloud. Protecting customer data, including choosing to encrypt it at rest, is the customer's job.\n\nWhy the others are wrong:\n• Wiping disk drives after use is AWS's job as part of media disposal.\n• Hardware firmware updates are handled by AWS.\n• Physical network cabling in data centers is AWS's responsibility.",
    "service": "Shared responsibility model",
    "source": "T1-Q1"
  },
  {
    "id": 2,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "The use of what AWS feature or service allows companies to track and categorize spending on a detailed level?",
    "options": [
      "Cost allocation tags",
      "Consolidated billing",
      "AWS Budgets",
      "AWS Marketplace"
    ],
    "answer": [
      0
    ],
    "explanation": "Cost allocation tags are key-value labels you put on resources and turn on in the Billing console. AWS then breaks down costs by those tags, so spending can be tracked by project, team, or environment in fine detail.\n\nWhy the others are wrong:\n• Consolidated billing combines bills for many accounts; it does not categorize spending inside them.\n• AWS Budgets alerts on spend against thresholds; it relies on tags to filter but does not categorize spending itself.\n• AWS Marketplace is a store for third-party software.",
    "service": "Cost allocation tags",
    "source": "T1-Q2"
  },
  {
    "id": 3,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which service stores objects, provides real-time access to those objects, and offers versioning and lifecycle capabilities?",
    "options": [
      "Amazon Glacier",
      "AWS Storage Gateway",
      "Amazon S3",
      "Amazon EBS"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon S3 is object storage that gives immediate access to stored objects, and it supports versioning and lifecycle policies that move or expire objects over time.\n\nWhy the others are wrong:\n• Amazon S3 Glacier (the old 'Amazon Glacier') is archive storage; classic Glacier retrievals were not real-time.\n• AWS Storage Gateway connects on-premises systems to AWS storage; it is not itself the object store.\n• Amazon EBS is block storage attached to EC2, not an object store.",
    "service": "Amazon S3",
    "source": "T1-Q3"
  },
  {
    "id": 4,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What AWS team assists customers with accelerating cloud adoption through paid engagements in any of several specialty practice areas?",
    "options": [
      "AWS Enterprise Support",
      "AWS Solutions Architects",
      "AWS Professional Services",
      "AWS Account Managers"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Professional Services is a paid consulting team of AWS experts that helps customers speed up cloud adoption through engagements in specialty practice areas such as migration, security, and data.\n\nWhy the others are wrong:\n• Enterprise Support is a support plan, not a consulting team for adoption projects.\n• AWS Solutions Architects mostly give architecture guidance as part of the account relationship, not paid practice engagements.\n• Account Managers handle the commercial relationship, not hands-on delivery.",
    "service": "AWS Professional Services",
    "source": "T1-Q4"
  },
  {
    "id": 5,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A customer would like to design and build a new workload on AWS Cloud but does not have the AWS-related software technical expertise in-house. Which of the following AWS programs can a customer take advantage of to achieve that outcome?",
    "options": [
      "AWS Partner Network Technology Partners",
      "AWS Marketplace",
      "AWS Partner Network Consulting Partners",
      "AWS Service Catalog"
    ],
    "answer": [
      2
    ],
    "explanation": "APN Consulting Partners (now called AWS Partners offering services) are professional services firms that design, build, and migrate workloads for customers who lack in-house AWS skills. The APN program has since been folded into the AWS Partner Network 'AWS Partners' structure.\n\nWhy the others are wrong:\n• APN Technology Partners provide software products, not hands-on building services.\n• AWS Marketplace sells software; it does not supply expertise to design a workload.\n• AWS Service Catalog lets organizations manage approved IT products; it gives no outside expertise.",
    "service": "AWS Partners (Consulting/Services Partners)",
    "source": "T1-Q5"
  },
  {
    "id": 6,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Distributing workloads across multiple Availability Zones supports which cloud architecture design principle?",
    "options": [
      "Implement automation.",
      "Design for agility.",
      "Design for failure.",
      "Implement elasticity."
    ],
    "answer": [
      2
    ],
    "explanation": "Spreading workloads across multiple Availability Zones means a failure in one AZ does not take down the application. This is the 'design for failure' principle: assume components will fail and build so the system keeps working.\n\nWhy the others are wrong:\n• Automation is about scripting and repeatable processes, not AZ distribution.\n• Agility is about speed of provisioning and experimenting.\n• Elasticity is about scaling capacity up and down with demand.",
    "service": "High availability / design for failure",
    "source": "T1-Q6"
  },
  {
    "id": 7,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services can host a Microsoft SQL Server database?",
    "options": [
      "Amazon EC2",
      "Amazon Relational Database Service (Amazon RDS)",
      "Amazon Aurora",
      "Amazon Redshift",
      "Amazon S3"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "You can run Microsoft SQL Server yourself on Amazon EC2 (Windows or Linux instances), or use Amazon RDS, which offers SQL Server as a managed engine.\n\nWhy the others are wrong:\n• Amazon Aurora is only compatible with MySQL and PostgreSQL.\n• Amazon Redshift is a data warehouse, not a SQL Server host.\n• Amazon S3 is object storage and cannot run a database engine.",
    "service": "Amazon EC2 / Amazon RDS for SQL Server",
    "source": "T1-Q7"
  },
  {
    "id": 8,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the following inspects AWS environments to find opportunities that can save money for users and also improve system performance?",
    "options": [
      "AWS Cost Explorer",
      "AWS Trusted Advisor",
      "Consolidated billing",
      "Detailed billing"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Trusted Advisor inspects your AWS environment and gives recommendations in categories including cost optimization and performance, such as idle resources or underused instances.\n\nWhy the others are wrong:\n• Cost Explorer shows and forecasts spending but does not inspect resources for performance improvements.\n• Consolidated billing combines bills; it does not inspect environments.\n• Detailed billing reports list charges; they do not make recommendations.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q8"
  },
  {
    "id": 9,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the following Amazon EC2 pricing models allow customers to use existing server-bound software licenses?",
    "options": [
      "Spot Instances",
      "Reserved Instances",
      "Dedicated Hosts",
      "On-Demand Instances"
    ],
    "answer": [
      2
    ],
    "explanation": "Dedicated Hosts give you a physical server dedicated to you with visibility into sockets and cores, so you can bring existing per-socket, per-core, or per-VM server-bound licenses (for example Windows Server or SQL Server).\n\nWhy the others are wrong:\n• Spot Instances run on shared hardware that can be reclaimed; they do not meet server-bound licensing terms.\n• Reserved Instances are a billing discount, not a hardware placement option.\n• On-Demand Instances run on shared hardware with no host visibility.",
    "service": "EC2 Dedicated Hosts",
    "source": "T1-Q9"
  },
  {
    "id": 10,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which AWS characteristics make AWS cost effective for a workload with dynamic user demand?",
    "options": [
      "High availability",
      "Shared security model",
      "Elasticity",
      "Pay-as-you-go pricing",
      "Reliability"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "Elasticity lets capacity grow and shrink automatically with demand, and pay-as-you-go pricing means you pay only for what you actually use. Together they avoid paying for idle capacity when demand drops.\n\nWhy the others are wrong:\n• High availability improves uptime but does not lower cost for changing demand.\n• The shared security model splits security duties; it is not a cost feature.\n• Reliability is about recovering from failure, not matching cost to demand.",
    "service": "Elasticity and pay-as-you-go",
    "source": "T1-Q10"
  },
  {
    "id": 11,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which service enables risk auditing by continuously monitoring and logging account activity, including user actions in the AWS Management Console and AWS SDKs?",
    "options": [
      "Amazon CloudWatch",
      "AWS CloudTrail",
      "AWS Con g",
      "AWS Health"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS CloudTrail records API calls and account activity, whether made from the Management Console, CLI, or SDKs. This log supports governance, compliance, and risk auditing.\n\nWhy the others are wrong:\n• Amazon CloudWatch monitors metrics and logs for performance, not a record of who did what.\n• AWS Config tracks resource configuration changes, not every user action.\n• AWS Health reports AWS service events affecting your account.",
    "service": "AWS CloudTrail",
    "source": "T1-Q11"
  },
  {
    "id": 12,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are characteristics of Amazon S3?",
    "options": [
      "A global file system",
      "An object store",
      "A local file store",
      "A network file system",
      "A durable storage system"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Amazon S3 is an object store, and it is designed for 99.999999999% (11 nines) durability, making it a durable storage system.\n\nWhy the others are wrong:\n• S3 is not a file system; it has no global file system semantics.\n• S3 is a regional managed service, not local storage.\n• Network file systems are provided by Amazon EFS or FSx, not S3.",
    "service": "Amazon S3",
    "source": "T1-Q12"
  },
  {
    "id": 13,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which services can be used across hybrid AWS Cloud architectures?",
    "options": [
      "Amazon Route 53",
      "Virtual Private Gateway",
      "Classic Load Balancer",
      "Auto Scaling",
      "Amazon CloudWatch default metrics"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "Amazon Route 53 can resolve DNS for both AWS and on-premises resources, and a Virtual Private Gateway is the AWS end of a Site-to-Site VPN that links a VPC to an on-premises network. Both are used to connect hybrid architectures. This question is somewhat debated because other services can also span hybrid setups.\n\nWhy the others are wrong:\n• Classic Load Balancer is a legacy load balancer that only targets EC2 instances.\n• Auto Scaling launches and terminates AWS resources only.\n• CloudWatch default metrics cover AWS resources only; on-premises servers need the CloudWatch agent and custom metrics.",
    "service": "Hybrid cloud services",
    "source": "T1-Q13"
  },
  {
    "id": 14,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What costs are included when comparing AWS Total Cost of Ownership (TCO) with on-premises TCO?",
    "options": [
      "Project management",
      "Antivirus software licensing",
      "Data center security",
      "Software development"
    ],
    "answer": [
      2
    ],
    "explanation": "A TCO comparison looks at infrastructure costs that you no longer pay when moving to AWS, such as servers, storage, power, cooling, facilities, and data center security.\n\nWhy the others are wrong:\n• Project management costs exist in both models and are not part of the infrastructure comparison.\n• Antivirus licensing is software you still buy on AWS, so it is not a differentiating TCO item.\n• Software development costs are the same whether you run on premises or on AWS.",
    "service": "Total Cost of Ownership (TCO)",
    "source": "T1-Q14"
  },
  {
    "id": 15,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company is considering using AWS for a self-hosted database that requires a nightly shutdown for maintenance and cost-saving purposes. Which service should the company use?",
    "options": [
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon Elastic Compute Cloud (Amazon EC2) with Amazon EC2 instance store",
      "Amazon EC2 with Amazon Elastic Block Store (Amazon EBS)"
    ],
    "answer": [
      3
    ],
    "explanation": "A self-hosted database on EC2 needs storage that survives an instance stop. EBS volumes keep their data when the instance is stopped overnight, and you do not pay for compute while it is stopped.\n\nWhy the others are wrong:\n• Amazon Redshift is a managed data warehouse, not a self-hosted database.\n• DynamoDB is a managed serverless NoSQL service; there is nothing to shut down or self-host.\n• Instance store is temporary storage that is lost when the instance stops, so the database would be wiped every night.",
    "service": "Amazon EC2 with Amazon EBS",
    "source": "T1-Q15"
  },
  {
    "id": 16,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is a correct relationship between regions, Availability Zones, and edge locations?",
    "options": [
      "Data centers contain regions.",
      "Regions contain Availability Zones.",
      "Availability Zones contain edge locations.",
      "Edge locations contain regions."
    ],
    "answer": [
      1
    ],
    "explanation": "Each AWS Region is a geographic area made up of multiple, isolated Availability Zones. Edge locations are separate sites used by CloudFront and other edge services.\n\nWhy the others are wrong:\n• Regions contain data centers (through AZs), not the other way round.\n• Edge locations are separate from Availability Zones.\n• Edge locations do not contain Regions.",
    "service": "AWS Global Infrastructure",
    "source": "T1-Q16"
  },
  {
    "id": 17,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which AWS tools assist with estimating costs?",
    "options": [
      "Detailed billing report",
      "Cost allocation tags",
      "AWS Simple Monthly Calculator",
      "AWS Total Cost of Ownership (TCO) Calculator",
      "Cost Estimator"
    ],
    "answer": [
      1,
      2,
      3
    ],
    "explanation": "The AWS Simple Monthly Calculator (now replaced by the AWS Pricing Calculator) estimates monthly costs, and the TCO Calculator compared on-premises costs with AWS (now retired; use the Pricing Calculator and AWS Migration Evaluator). Cost allocation tags help attribute and estimate costs by workload. This question is outdated and debated, since neither tags nor billing reports are pure estimation tools.\n\nWhy the others are wrong:\n• The detailed billing report shows past charges rather than estimating future costs.\n• 'Cost Estimator' is not an AWS tool.",
    "service": "AWS Pricing Calculator / cost estimation",
    "source": "T1-Q17"
  },
  {
    "id": 18,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which of the following are advantages of AWS consolidated billing?",
    "options": [
      "The ability to receive one bill for multiple accounts",
      "Service limits increasing by default in all accounts",
      "A fixed discount on the monthly bill",
      "Potential volume discounts, as usage in all accounts is combined",
      "The automatic extension of the master account's AWS support plan to all accounts"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Consolidated billing gives one bill for all member accounts in an organization, and usage is combined across accounts so volume pricing tiers and discounts are reached sooner.\n\nWhy the others are wrong:\n• Service quotas are set per account and are not raised by consolidated billing.\n• There is no fixed discount for using consolidated billing.\n• Support plans apply per account and are not automatically extended to member accounts.",
    "service": "Consolidated billing (AWS Organizations)",
    "source": "T1-Q18"
  },
  {
    "id": 19,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the following Reserved Instance (RI) pricing models provides the highest average savings compared to On-Demand pricing?",
    "options": [
      "One-year, No Upfront, Standard RI pricing",
      "One-year, All Upfront, Convertible RI pricing",
      "Three-year, All Upfront, Standard RI pricing",
      "Three-year, No Upfront, Convertible RI pricing"
    ],
    "answer": [
      2
    ],
    "explanation": "Savings grow with longer terms, more money paid upfront, and less flexibility. A three-year, All Upfront, Standard RI therefore gives the largest discount compared with On-Demand.\n\nWhy the others are wrong:\n• A one-year, No Upfront term gives the smallest RI discount.\n• Convertible RIs and one-year terms both reduce the discount.\n• Convertible RIs with No Upfront payment save less than Standard All Upfront.",
    "service": "Reserved Instances",
    "source": "T1-Q19"
  },
  {
    "id": 20,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Compared with costs in traditional and virtualized data centers, AWS has:",
    "options": [
      "greater variable costs and greater upfront costs.",
      "fixed usage costs and lower upfront costs.",
      "lower variable costs and greater upfront costs.",
      "lower variable costs and lower upfront costs."
    ],
    "answer": [
      3
    ],
    "explanation": "AWS replaces large upfront hardware purchases with pay-as-you-go pricing, and economies of scale let AWS keep lowering prices. The result is lower upfront costs and lower variable costs.\n\nWhy the others are wrong:\n• AWS reduces, not increases, both cost types.\n• AWS usage costs are variable, not fixed.\n• AWS reduces upfront costs rather than increasing them.",
    "service": "Trade capital expense for variable expense",
    "source": "T1-Q20"
  },
  {
    "id": 21,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A characteristic of edge locations is that they:",
    "options": [
      "host Amazon EC2 instances closer to users.",
      "help lower latency and improve performance for users.",
      "cache frequently changing data without reaching the origin server.",
      "refresh data changes daily."
    ],
    "answer": [
      1
    ],
    "explanation": "Edge locations cache content close to end users through CloudFront, which lowers latency and improves performance.\n\nWhy the others are wrong:\n• EC2 instances run in Availability Zones, not edge locations.\n• Frequently changing data still has to come from the origin; caching helps most with content that changes less often.\n• Cache refresh is controlled by TTLs and invalidations, not a daily refresh.",
    "service": "Edge locations / Amazon CloudFront",
    "source": "T1-Q21"
  },
  {
    "id": 22,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following can limit Amazon Storage Service (Amazon S3) bucket access to specific users?",
    "options": [
      "A public and private key-pair",
      "Amazon Inspector",
      "AWS Identity and Access Management (IAM) policies",
      "Security Groups"
    ],
    "answer": [
      2
    ],
    "explanation": "IAM policies (and S3 bucket policies) define which users and roles can perform actions on a bucket, so they can limit access to specific users.\n\nWhy the others are wrong:\n• Key pairs are used for SSH into EC2 instances, not S3 authorization.\n• Amazon Inspector scans workloads for vulnerabilities; it does not control access.\n• Security groups control network traffic to instances, not access to S3 buckets.",
    "service": "AWS IAM policies",
    "source": "T1-Q22"
  },
  {
    "id": 23,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the following security-related actions are available at no cost?",
    "options": [
      "Calling AWS Support",
      "Contacting AWS Professional Services to request a workshop",
      "Accessing forums, blogs, and whitepapers",
      "Attending AWS classes at a local university"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS forums (now AWS re:Post), blogs, and whitepapers are freely available to everyone, including a great deal of security guidance.\n\nWhy the others are wrong:\n• Technical support beyond billing and account help needs a paid support plan.\n• AWS Professional Services engagements are paid.\n• University classes generally cost money and are not an AWS free offering.",
    "service": "AWS free resources",
    "source": "T1-Q23"
  },
  {
    "id": 24,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the Reserved Instance (RI) pricing models can change the attributes of the RI as long as the exchange results in the creation of RIs of equal or greater value?",
    "options": [
      "Dedicated RIs",
      "Scheduled RIs",
      "Convertible RIs",
      "Standard RIs"
    ],
    "answer": [
      2
    ],
    "explanation": "Convertible RIs can be exchanged for RIs with different attributes (instance family, OS, tenancy) as long as the new RIs are of equal or greater value.\n\nWhy the others are wrong:\n• 'Dedicated RI' is not a separate exchangeable RI type.\n• Scheduled RIs reserve capacity on a recurring schedule and cannot be exchanged (and are no longer offered).\n• Standard RIs give a bigger discount but cannot be exchanged for different attributes.",
    "service": "Convertible Reserved Instances",
    "source": "T1-Q24"
  },
  {
    "id": 25,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS feature will reduce the customer's total cost of ownership (TCO)?",
    "options": [
      "Shared responsibility security model",
      "Single tenancy",
      "Elastic computing",
      "Encryption"
    ],
    "answer": [
      2
    ],
    "explanation": "Elastic computing means you scale resources up and down to match demand, so you stop paying for idle capacity sized for peak load. This lowers total cost of ownership.\n\nWhy the others are wrong:\n• The shared responsibility model divides security tasks; it is not mainly a cost feature.\n• Single tenancy usually increases cost.\n• Encryption is a security control that does not reduce TCO.",
    "service": "Elasticity",
    "source": "T1-Q25"
  },
  {
    "id": 26,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following services will automatically scale with an expected increase in web traffic?",
    "options": [
      "AWS CodePipeline",
      "Elastic Load Balancing",
      "Amazon EBS",
      "AWS Direct Connect"
    ],
    "answer": [
      1
    ],
    "explanation": "Elastic Load Balancing is a managed service that automatically scales its own capacity as incoming traffic grows, spreading requests across healthy targets.\n\nWhy the others are wrong:\n• AWS CodePipeline is a CI/CD service, unrelated to web traffic.\n• EBS volumes do not scale with web traffic.\n• AWS Direct Connect is a fixed-bandwidth private network link.",
    "service": "Elastic Load Balancing",
    "source": "T1-Q26"
  },
  {
    "id": 27,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Where are AWS compliance documents, such as an SOC 1 report, located?",
    "options": [
      "Amazon Inspector",
      "AWS CloudTrail",
      "AWS Artifact",
      "AWS Certificate Manager"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Artifact is the self-service portal where you download AWS compliance reports such as SOC 1, SOC 2, and PCI reports, and accept agreements.\n\nWhy the others are wrong:\n• Amazon Inspector scans for vulnerabilities.\n• AWS CloudTrail records API activity.\n• AWS Certificate Manager manages SSL/TLS certificates.",
    "service": "AWS Artifact",
    "source": "T1-Q27"
  },
  {
    "id": 28,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the AWS shared responsibility model, which of the following activities are the customer's responsibility?",
    "options": [
      "Patching operating system components for Amazon Relational Database Server (Amazon RDS)",
      "Encrypting data on the client-side",
      "Training the data center staff",
      "Configuring Network Access Control Lists (ACL)",
      "Maintaining environmental controls within a data center"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Customers are responsible for their data and network configuration in the cloud. That includes client-side encryption and configuring network ACLs and security groups.\n\nWhy the others are wrong:\n• For Amazon RDS, AWS patches the database OS as a managed service.\n• Training data center staff is AWS's job.\n• Environmental controls in data centers (power, cooling) are AWS's responsibility.",
    "service": "Shared responsibility model",
    "source": "T1-Q28"
  },
  {
    "id": 29,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which is a recommended pattern for designing a highly available architecture on AWS?",
    "options": [
      "Ensure that components have low-latency network connectivity.",
      "Run enough Amazon EC2 instances to operate at peak load.",
      "Ensure that the application is designed to accommodate failure of any single component.",
      "Use a monolithic application that handles all operations."
    ],
    "answer": [
      2
    ],
    "explanation": "Highly available systems are built so no single component failure brings the application down, for example by using redundancy across Availability Zones.\n\nWhy the others are wrong:\n• Low-latency connectivity helps performance, not availability.\n• Running for peak load all the time wastes money and does not remove single points of failure.\n• A monolithic application is a single point of failure.",
    "service": "High availability design",
    "source": "T1-Q29"
  },
  {
    "id": 30,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "According to best practices, how should an application be designed to run in the AWS Cloud?",
    "options": [
      "Use tighly coupled components.",
      "Use loosely coupled components.",
      "Use infrequently coupled components.",
      "Use frequently coupled components."
    ],
    "answer": [
      1
    ],
    "explanation": "AWS best practice is to use loosely coupled components, for example linked through queues or APIs, so one component can fail or scale without affecting the others.\n\nWhy the others are wrong:\n• Tightly coupled components spread failures and limit scaling.\n• 'Infrequently coupled' is not an architecture term.\n• 'Frequently coupled' is not an architecture term.",
    "service": "Loose coupling",
    "source": "T1-Q30"
  },
  {
    "id": 31,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "AWS supports which of the following methods to add security to Identity and Access Management (IAM) users?",
    "options": [
      "Implementing Amazon Rekognition",
      "Using AWS Shield-protected resources",
      "Blocking access with Security Groups",
      "Using Multi-Factor Authentication (MFA)",
      "Enforcing password strength and expiration"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "IAM lets you require multi-factor authentication for users and set an account password policy that enforces strength and expiration rules.\n\nWhy the others are wrong:\n• Amazon Rekognition is image and video analysis.\n• AWS Shield protects against DDoS attacks, not IAM user sign-in.\n• Security groups filter network traffic to resources; they do not secure IAM users.",
    "service": "IAM security features",
    "source": "T1-Q31"
  },
  {
    "id": 32,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services should be used for read/write of constantly changing data?",
    "options": [
      "Amazon Glacier",
      "Amazon RDS",
      "AWS Snowball",
      "Amazon Redshift",
      "Amazon EFS"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Amazon RDS (relational databases) and Amazon EFS (shared file system) are built for frequent reads and writes of data that changes constantly.\n\nWhy the others are wrong:\n• S3 Glacier (old name Amazon Glacier) is for archives that are rarely accessed.\n• AWS Snowball is a physical device for moving data in bulk.\n• Amazon Redshift is a data warehouse tuned for analytics, not constant transactional writes.",
    "service": "Amazon RDS / Amazon EFS",
    "source": "T1-Q32"
  },
  {
    "id": 33,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is one of the advantages of the Amazon Relational Database Service (Amazon RDS)?",
    "options": [
      "It simpli es relational database administration tasks.",
      "It provides 99.99999999999% reliability and durability.",
      "It automatically scales databases for loads.",
      "It enabled users to dynamically adjust CPU and RAM resources."
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon RDS is a managed relational database that automates admin tasks such as provisioning, patching, backups, and failover, which simplifies database administration.\n\nWhy the others are wrong:\n• The 11-nines figure is S3 durability, not RDS.\n• RDS does not automatically scale compute for load (storage autoscaling exists, but instance sizing is a manual change).\n• Changing CPU and RAM means modifying the instance class; it is not dynamic.",
    "service": "Amazon RDS",
    "source": "T1-Q33"
  },
  {
    "id": 34,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A customer needs to run a MySQL database that easily scales. Which AWS service should they use?",
    "options": [
      "Amazon Aurora",
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon ElastiCache"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Aurora is a MySQL- and PostgreSQL-compatible managed database. Its storage grows automatically and it supports up to 15 read replicas, so a MySQL workload scales easily.\n\nWhy the others are wrong:\n• Amazon Redshift is a data warehouse, not a MySQL database.\n• DynamoDB is a NoSQL database and is not MySQL-compatible.\n• ElastiCache is an in-memory cache (Redis/Memcached).",
    "service": "Amazon Aurora",
    "source": "T1-Q34"
  },
  {
    "id": 35,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following components of the AWS Global Infrastructure consists of one or more discrete data centers interconnected through low latency links?",
    "options": [
      "Availability Zone",
      "Edge location",
      "Region",
      "Private networking"
    ],
    "answer": [
      0
    ],
    "explanation": "An Availability Zone is one or more discrete data centers with redundant power and networking, connected to other AZs in the Region by low-latency links.\n\nWhy the others are wrong:\n• Edge locations are CloudFront caching sites.\n• A Region is a geographic area containing multiple AZs.\n• 'Private networking' is not a component of the global infrastructure.",
    "service": "Availability Zones",
    "source": "T1-Q35"
  },
  {
    "id": 36,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following is a shared control between the customer and AWS?",
    "options": [
      "Providing a key for Amazon S3 client-side encryption",
      "Configuration of an Amazon EC2 instance",
      "Environmental controls of physical AWS data centers",
      "Awareness and training"
    ],
    "answer": [
      3
    ],
    "explanation": "Awareness and training is a shared control: AWS trains its own employees, and customers must train their own staff.\n\nWhy the others are wrong:\n• Client-side encryption keys are entirely the customer's responsibility.\n• Configuring an EC2 instance's guest OS and apps is the customer's job.\n• Physical and environmental controls are AWS's job only.",
    "service": "Shared controls",
    "source": "T1-Q36"
  },
  {
    "id": 37,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "How many Availability Zones should compute resources be provisioned across to achieve high availability?",
    "options": [
      "A minimum of one",
      "A minimum of two",
      "A minimum of three",
      "A minimum of four or more"
    ],
    "answer": [
      1
    ],
    "explanation": "To be highly available, resources should be deployed across at least two Availability Zones, so the loss of one AZ does not take the workload down.\n\nWhy the others are wrong:\n• A single AZ is a single point of failure.\n• Three AZs are often used but are not the minimum.\n• Four or more is more than the minimum needed.",
    "service": "High availability across AZs",
    "source": "T1-Q37"
  },
  {
    "id": 38,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "One of the advantages to moving infrastructure from an on-premises data center to the AWS Cloud is:",
    "options": [
      "it allows the business to eliminate IT bills.",
      "it allows the business to put a server in each customer's data center.",
      "it allows the business to focus on business activities.",
      "it allows the business to leave servers unpatched."
    ],
    "answer": [
      2
    ],
    "explanation": "Moving to AWS removes the 'undifferentiated heavy lifting' of running data centers, so the business can focus on its core activities and customers.\n\nWhy the others are wrong:\n• IT bills do not disappear; you still pay for AWS usage.\n• Putting servers in customer data centers is not what the cloud offers.\n• Customers must still patch their own servers on AWS.",
    "service": "Stop spending money on data centers",
    "source": "T1-Q38"
  },
  {
    "id": 39,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is the lowest-cost, durable storage option for retaining database backups for immediate retrieval?",
    "options": [
      "Amazon S3",
      "Amazon Glacier",
      "Amazon EBS",
      "Amazon EC2 Instance Store"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon S3 is low-cost and highly durable, and its data can be retrieved immediately, which suits backups that may need to be restored right away.\n\nWhy the others are wrong:\n• Classic Amazon Glacier (now S3 Glacier Flexible Retrieval) costs less, but retrieval takes minutes to hours, so it is not immediate.\n• EBS costs more and is tied to an Availability Zone.\n• Instance store is temporary storage and is lost when the instance stops.",
    "service": "Amazon S3",
    "source": "T1-Q39"
  },
  {
    "id": 40,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS IAM feature allows developers to access AWS services through the AWS CLI?",
    "options": [
      "API keys",
      "Access keys",
      "User names/Passwords",
      "SSH keys"
    ],
    "answer": [
      1
    ],
    "explanation": "The AWS CLI signs requests with an access key ID and secret access key that belong to an IAM user (or temporary credentials).\n\nWhy the others are wrong:\n• 'API keys' are used for API Gateway, not IAM CLI access.\n• Usernames and passwords are for the Management Console.\n• SSH keys are for logging in to EC2 instances.",
    "service": "IAM access keys",
    "source": "T1-Q40"
  },
  {
    "id": 41,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following is a fast and reliable NoSQL database service?",
    "options": [
      "Amazon Redshift",
      "Amazon RDS",
      "Amazon DynamoDB",
      "Amazon S3"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon DynamoDB is a fully managed NoSQL key-value and document database with consistent single-digit millisecond performance at any scale.\n\nWhy the others are wrong:\n• Amazon Redshift is a relational data warehouse.\n• Amazon RDS runs relational SQL databases.\n• Amazon S3 is object storage, not a database.",
    "service": "Amazon DynamoDB",
    "source": "T1-Q41"
  },
  {
    "id": 42,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is an example of agility in the AWS Cloud?",
    "options": [
      "Access to multiple instance types",
      "Access to managed services",
      "Using Consolidated Billing to produce one bill",
      "Decreased acquisition time for new compute resources"
    ],
    "answer": [
      3
    ],
    "explanation": "Agility in AWS means you can get new resources in minutes instead of waiting weeks to buy hardware, so acquisition time drops sharply and teams can experiment faster.\n\nWhy the others are wrong:\n• Many instance types is about choice, not agility.\n• Managed services reduce operational work but are not the textbook example of agility.\n• Consolidated billing is a billing feature.",
    "service": "Agility",
    "source": "T1-Q42"
  },
  {
    "id": 43,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which service should a customer use to consolidate and centrally manage multiple AWS accounts?",
    "options": [
      "AWS IAM",
      "AWS Organizations",
      "AWS Schema Conversion Tool",
      "AWS Con g"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Organizations lets you group, manage, and govern many AWS accounts centrally, with consolidated billing and service control policies.\n\nWhy the others are wrong:\n• IAM manages identities within an account.\n• The AWS Schema Conversion Tool converts database schemas for migrations.\n• AWS Config tracks resource configurations.",
    "service": "AWS Organizations",
    "source": "T1-Q43"
  },
  {
    "id": 44,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What approach to transcoding a large number of individual video files adheres to AWS architecture principles?",
    "options": [
      "Using many instances in parallel",
      "Using a single large instance during off-peak hours",
      "Using dedicated hardware",
      "Using a large GPU instance type"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS architecture favors horizontal scaling: process many independent video files at the same time across many instances, then shut them down when finished.\n\nWhy the others are wrong:\n• A single instance at off-peak times is slow and a single point of failure.\n• Dedicated hardware goes against using elastic, on-demand resources.\n• One large GPU instance is vertical scaling and still processes files one batch at a time.",
    "service": "Horizontal scaling / parallel processing",
    "source": "T1-Q44"
  },
  {
    "id": 45,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "For which auditing process does AWS have sole responsibility?",
    "options": [
      "AWS IAM policies",
      "Physical security",
      "Amazon S3 bucket policies",
      "AWS CloudTrail Logs"
    ],
    "answer": [
      1
    ],
    "explanation": "Physical security of data centers is entirely AWS's responsibility, so AWS alone is audited on it (customers rely on AWS's third-party reports through AWS Artifact).\n\nWhy the others are wrong:\n• IAM policies are written and managed by the customer.\n• S3 bucket policies are configured by the customer.\n• CloudTrail logs are reviewed by the customer.",
    "service": "Shared responsibility model - physical security",
    "source": "T1-Q45"
  },
  {
    "id": 46,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which feature of the AWS Cloud will support an international company's requirement for low latency to all of its customers?",
    "options": [
      "Fault tolerance",
      "Global reach",
      "Pay-as-you-go pricing",
      "High availability"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS has Regions and edge locations around the world, so a company can deploy close to customers in many countries and give all of them low latency.\n\nWhy the others are wrong:\n• Fault tolerance is about surviving failures, not latency.\n• Pay-as-you-go is a pricing model.\n• High availability is about uptime, not latency.",
    "service": "Global reach",
    "source": "T1-Q46"
  },
  {
    "id": 47,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following is the customer's responsibility under the AWS shared responsibility model?",
    "options": [
      "Patching underlying infrastructure",
      "Physical security",
      "Patching Amazon EC2 instances",
      "Patching network infrastructure"
    ],
    "answer": [
      2
    ],
    "explanation": "For EC2 (infrastructure as a service), the customer manages the guest operating system, which includes patching it.\n\nWhy the others are wrong:\n• Underlying infrastructure is patched by AWS.\n• Physical security is AWS's job.\n• Network infrastructure patching is done by AWS.",
    "service": "Shared responsibility model",
    "source": "T1-Q47"
  },
  {
    "id": 48,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A customer is using multiple AWS accounts with separate billing. How can the customer take advantage of volume discounts with minimal impact to the AWS resources?",
    "options": [
      "Create one global AWS acount and move all AWS resources to tha account.",
      "Sign up for three years of Reserved Instance pricing up front.",
      "Use the consolidated billing feature from AWS Organizations.",
      "Sign up for the AWS Enterprise support plan to get volume discounts."
    ],
    "answer": [
      2
    ],
    "explanation": "Consolidated billing in AWS Organizations combines usage from all linked accounts for volume discounts, without moving any resources.\n\nWhy the others are wrong:\n• Moving everything into one account is disruptive, which is the opposite of minimal impact.\n• Buying RIs is a separate commitment and does not combine usage across accounts.\n• Support plans do not grant volume discounts.",
    "service": "Consolidated billing (AWS Organizations)",
    "source": "T1-Q48"
  },
  {
    "id": 49,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are features of Amazon CloudWatch Logs?",
    "options": [
      "Summaries by Amazon Simple Notification Service (Amazon SNS)",
      "Free Amazon Elasticsearch Service analytics",
      "Provided at no charge",
      "Real-time monitoring",
      "Adjustable retention"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "CloudWatch Logs lets you monitor log data in near real time (for example with metric filters and alarms), and you can set retention for each log group, from one day to indefinitely.\n\nWhy the others are wrong:\n• SNS sends notifications; it does not produce log summaries.\n• Sending logs to Elasticsearch (now OpenSearch) costs money; the analytics are not free.\n• CloudWatch Logs charges for ingestion and storage beyond the free tier.",
    "service": "Amazon CloudWatch Logs",
    "source": "T1-Q49"
  },
  {
    "id": 50,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following is an AWS managed Domain Name System (DNS) web service?",
    "options": [
      "Amazon Route 53",
      "Amazon Neptune",
      "Amazon SageMaker",
      "Amazon Lightsail"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Route 53 is AWS's highly available, scalable DNS web service, which also handles domain registration and health checks.\n\nWhy the others are wrong:\n• Amazon Neptune is a graph database.\n• Amazon SageMaker is a machine learning platform.\n• Amazon Lightsail provides simple virtual private servers.",
    "service": "Amazon Route 53",
    "source": "T1-Q50"
  },
  {
    "id": 51,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "A customer is deploying a new application and needs to choose an AWS Region. Which of the following factors could influence the customer's decision?",
    "options": [
      "Reduced latency to users",
      "The application's presentation in the local language",
      "Data sovereignty compliance",
      "Cooling costs in hotter climates",
      "Proximity to the customer's o ce for on-site visits"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Region choice depends on latency to users, data sovereignty and compliance rules, service availability, and price. Being close to users lowers latency, and some laws require data to stay in a specific country.\n\nWhy the others are wrong:\n• Language presentation is handled by the application, not the Region.\n• Cooling costs are AWS's problem and are not shown to customers that way.\n• AWS data centers do not allow customer on-site visits.",
    "service": "Choosing an AWS Region",
    "source": "T1-Q51"
  },
  {
    "id": 52,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which storage service can be used as a low-cost option for hosting static websites?",
    "options": [
      "Amazon Glacier",
      "Amazon DynamoDB",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Simple Storage Service (Amazon S3)"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon S3 can host static websites (HTML, CSS, JavaScript, images) directly from a bucket at very low cost, often with CloudFront in front of it.\n\nWhy the others are wrong:\n• S3 Glacier is archive storage and cannot serve websites.\n• DynamoDB is a database, not a web host.\n• EFS is a file system for compute instances and cannot serve a website by itself.",
    "service": "Amazon S3 static website hosting",
    "source": "T1-Q52"
  },
  {
    "id": 53,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which Amazon EC2 instance pricing model can provide discounts of up to 90%?",
    "options": [
      "Reserved Instances",
      "On-Demand",
      "Dedicated Hosts",
      "Spot Instances"
    ],
    "answer": [
      3
    ],
    "explanation": "Spot Instances use spare EC2 capacity at discounts of up to 90% off On-Demand, but AWS can reclaim them with a two-minute warning.\n\nWhy the others are wrong:\n• Reserved Instances save up to about 72%.\n• On-Demand is the full list price.\n• Dedicated Hosts are the most expensive option.",
    "service": "EC2 Spot Instances",
    "source": "T1-Q53"
  },
  {
    "id": 54,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What is the AWS customer responsible for according to the AWS shared responsibility model?",
    "options": [
      "Physical access controls",
      "Data encryption",
      "Secure disposal of storage devices",
      "Environmental risk management"
    ],
    "answer": [
      1
    ],
    "explanation": "Customers are responsible for protecting their data, which includes deciding on and configuring encryption.\n\nWhy the others are wrong:\n• Physical access controls are AWS's job.\n• Secure disposal of storage devices is done by AWS.\n• Environmental risk management for data centers is AWS's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q54"
  },
  {
    "id": 55,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following AWS Cloud services can be used to run a customer-managed relational database?",
    "options": [
      "Amazon EC2",
      "Amazon Route 53",
      "Amazon ElastiCache",
      "Amazon DynamoDB"
    ],
    "answer": [
      0
    ],
    "explanation": "To run a customer-managed relational database, you install and run the database engine yourself on an EC2 instance and handle all the management.\n\nWhy the others are wrong:\n• Route 53 is DNS.\n• ElastiCache is a managed in-memory cache, not a relational database.\n• DynamoDB is a managed NoSQL database.",
    "service": "Amazon EC2",
    "source": "T1-Q55"
  },
  {
    "id": 56,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company is looking for a scalable data warehouse solution. Which of the following AWS solutions would meet the company's needs?",
    "options": [
      "Amazon Simple Storage Service (Amazon S3)",
      "Amazon DynamoDB",
      "Amazon Kinesis",
      "Amazon Redshift"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Redshift is AWS's fully managed, petabyte-scale data warehouse for analytics with SQL.\n\nWhy the others are wrong:\n• S3 is object storage; it can hold a data lake but is not a data warehouse.\n• DynamoDB is a NoSQL operational database.\n• Kinesis streams real-time data.",
    "service": "Amazon Redshift",
    "source": "T1-Q56"
  },
  {
    "id": 57,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which statement best describes Elastic Load Balancing?",
    "options": [
      "It translates a domain name into an IP address using DNS.",
      "It distributes incoming application traffic across one or more Amazon EC2 instances.",
      "It collects metrics on connected Amazon EC2 instances.",
      "It automatically adjusts the number of Amazon EC2 instances to support incoming traffic."
    ],
    "answer": [
      1
    ],
    "explanation": "Elastic Load Balancing automatically spreads incoming application traffic across multiple targets such as EC2 instances, containers, and IP addresses.\n\nWhy the others are wrong:\n• Translating domain names is DNS (Route 53).\n• Collecting metrics is CloudWatch.\n• Adjusting instance counts is EC2 Auto Scaling.",
    "service": "Elastic Load Balancing",
    "source": "T1-Q57"
  },
  {
    "id": 58,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are valid ways for a customer to interact with AWS services?",
    "options": [
      "Command line interface",
      "On-premises",
      "Software Development Kits",
      "Software-as-a-service",
      "Hybrid"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "You can interact with AWS through the Management Console, the Command Line Interface, the SDKs, and the APIs.\n\nWhy the others are wrong:\n• 'On-premises' is a deployment location, not a way to use AWS services.\n• Software-as-a-service is a cloud service model, not an access method.\n• 'Hybrid' is an architecture model, not an access method.",
    "service": "Ways to access AWS",
    "source": "T1-Q58"
  },
  {
    "id": 59,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "The AWS Cloud's multiple Regions are an example of:",
    "options": [
      "agility.",
      "global infrastructure.",
      "elasticity.",
      "pay-as-you-go pricing."
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Regions around the world are part of the AWS global infrastructure, together with Availability Zones and edge locations.\n\nWhy the others are wrong:\n• Agility is about speed of provisioning.\n• Elasticity is scaling with demand.\n• Pay-as-you-go is a pricing model.",
    "service": "AWS Global Infrastructure",
    "source": "T1-Q59"
  },
  {
    "id": 60,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following AWS services can be used to serve large amounts of online video content with the lowest possible latency?",
    "options": [
      "AWS Storage Gateway",
      "Amazon S3",
      "Amazon Elastic File System (EFS)",
      "Amazon Glacier",
      "Amazom CloudFront"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Store video in Amazon S3 as the origin and deliver it through Amazon CloudFront, which caches content at edge locations close to viewers for the lowest latency.\n\nWhy the others are wrong:\n• Storage Gateway connects on-premises applications to cloud storage.\n• EFS is a file system for compute instances, not a content delivery service.\n• S3 Glacier is slow-retrieval archive storage.",
    "service": "Amazon CloudFront with Amazon S3",
    "source": "T1-Q60"
  },
  {
    "id": 61,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Web servers running on Amazon EC2 access a legacy application running in a corporate data center. What term would describe this model?",
    "options": [
      "Cloud-native",
      "Partner network",
      "Hybrid architecture",
      "Infrastructure as a service"
    ],
    "answer": [
      2
    ],
    "explanation": "When cloud resources (EC2 web servers) work together with on-premises systems (a legacy app in a corporate data center), the setup is called a hybrid architecture.\n\nWhy the others are wrong:\n• Cloud-native means fully built in the cloud.\n• Partner network refers to the AWS Partner Network program.\n• IaaS is a service model, not a description of a mixed deployment.",
    "service": "Hybrid architecture",
    "source": "T1-Q61"
  },
  {
    "id": 62,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is the benefit of using AWS managed services, such as Amazon ElastiCache and Amazon Relational Database Service (Amazon RDS)?",
    "options": [
      "They require the customer to monitor and replace failing instances.",
      "They have better performance than customer-managed services.",
      "They simplify patching and updating underlying OSs.",
      "They do not require the customer to optimize instance type or size selections."
    ],
    "answer": [
      2
    ],
    "explanation": "With managed services like RDS and ElastiCache, AWS handles operational tasks such as patching and updating the underlying operating systems.\n\nWhy the others are wrong:\n• AWS handles detecting and replacing failed instances, not the customer.\n• Managed services are not guaranteed to perform better than self-managed ones.\n• Customers still choose instance types and sizes.",
    "service": "AWS managed services",
    "source": "T1-Q62"
  },
  {
    "id": 63,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which service provides a virtually unlimited amount of online highly durable object storage?",
    "options": [
      "Amazon Redshift",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Container Service (Amazon ECS)",
      "Amazon S3"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon S3 offers virtually unlimited object storage with 11 nines of durability, all accessible over the internet.\n\nWhy the others are wrong:\n• Redshift is a data warehouse.\n• EFS is a file system, not object storage.\n• ECS runs containers.",
    "service": "Amazon S3",
    "source": "T1-Q63"
  },
  {
    "id": 64,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following Identity and Access Management (IAM) entities is associated with an access key ID and secret access key when using AWS Command Line Interface (AWS CLI)?",
    "options": [
      "IAM group",
      "IAM user",
      "IAM role",
      "IAM policy"
    ],
    "answer": [
      1
    ],
    "explanation": "Long-term access keys (an access key ID and secret access key) belong to IAM users, and the CLI uses them to sign requests.\n\nWhy the others are wrong:\n• IAM groups only collect users and have no credentials.\n• IAM roles give temporary credentials, not long-term access keys.\n• IAM policies are permission documents, not identities.",
    "service": "IAM users and access keys",
    "source": "T1-Q64"
  },
  {
    "id": 65,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following security-related services does AWS offer?",
    "options": [
      "Multi-factor authentication physical tokens",
      "AWS Trusted Advisor security checks",
      "Data encryption",
      "Automated penetration testing",
      "Amazon S3 copyrighted content detection"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Trusted Advisor includes security checks (such as open security groups or a root account without MFA), and AWS offers data encryption across many services with AWS KMS. This one is debated because AWS also supports, and once sold, hardware MFA tokens.\n\nWhy the others are wrong:\n• MFA physical tokens come from third-party vendors; AWS does not offer them as a service.\n• AWS does not provide automated penetration testing (Amazon Inspector scans for vulnerabilities but is not pen testing).\n• S3 has no copyrighted content detection feature.",
    "service": "AWS security services",
    "source": "T1-Q65"
  },
  {
    "id": 66,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS managed service is used to host databases?",
    "options": [
      "AWS Batch",
      "AWS Artifact",
      "AWS Data Pipeline",
      "Amazon RDS"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon RDS is the AWS managed service for hosting relational databases such as MySQL, PostgreSQL, MariaDB, Oracle, and SQL Server.\n\nWhy the others are wrong:\n• AWS Batch runs batch computing jobs.\n• AWS Artifact gives access to compliance reports.\n• AWS Data Pipeline moves and transforms data and is now in maintenance mode.",
    "service": "Amazon RDS",
    "source": "T1-Q66"
  },
  {
    "id": 67,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service provides a simple and scalable shared file storage solution for use with Linux-based AWS and on-premises servers?",
    "options": [
      "Amazon S3",
      "Amazon Glacier",
      "Amazon EBS",
      "Amazon EFS"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon EFS is a simple, scalable NFS file system that many Linux EC2 instances and on-premises servers can mount at the same time.\n\nWhy the others are wrong:\n• S3 is object storage, not a shared POSIX file system.\n• S3 Glacier is archive storage.\n• EBS volumes are block storage that normally attaches to a single instance.",
    "service": "Amazon EFS",
    "source": "T1-Q67"
  },
  {
    "id": 68,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "When architecting cloud applications, which of the following are a key design principle?",
    "options": [
      "Use the largest instance possible",
      "Provision capacity for peak load",
      "Use the Scrum development process",
      "Implement elasticity"
    ],
    "answer": [
      3
    ],
    "explanation": "Implementing elasticity, which means scaling resources automatically to match demand, is a key cloud design principle.\n\nWhy the others are wrong:\n• Using the largest instance wastes money and does not scale.\n• Provisioning for peak load is the on-premises habit the cloud avoids.\n• Scrum is a development process, not a cloud architecture principle.",
    "service": "Elasticity",
    "source": "T1-Q68"
  },
  {
    "id": 69,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service should be used for long-term, low-cost storage of data backups?",
    "options": [
      "Amazon RDS",
      "Amazon Glacier",
      "AWS Snowball",
      "AWS EBS"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Glacier (now the Amazon S3 Glacier storage classes) is designed for long-term, low-cost archival storage such as backups.\n\nWhy the others are wrong:\n• RDS is a database service.\n• Snowball is for physically moving data, not storing it long term.\n• EBS is costlier block storage attached to instances.",
    "service": "Amazon S3 Glacier",
    "source": "T1-Q69"
  },
  {
    "id": 70,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the shared responsibility model, which of the following is a shared control between a customer and AWS?",
    "options": [
      "Physical controls",
      "Patch management",
      "Zone security",
      "Data center auditing"
    ],
    "answer": [
      1
    ],
    "explanation": "Patch management is a shared control: AWS patches the infrastructure, and customers patch their guest operating systems and applications.\n\nWhy the others are wrong:\n• Physical controls are AWS only.\n• Zone security for data centers is handled by AWS (customers handle their own network zoning separately).\n• Data center auditing is AWS only.",
    "service": "Shared controls",
    "source": "T1-Q70"
  },
  {
    "id": 71,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service allows companies to connect an Amazon VPC to an on-premises data center?",
    "options": [
      "AWS VPN",
      "Amazon Redshift",
      "API Gateway",
      "Amazon Direct Connect"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS VPN (Site-to-Site VPN) creates an encrypted tunnel between a VPC and an on-premises data center over the internet. AWS Direct Connect can also do this, but option D uses the wrong name ('Amazon Direct Connect'), so AWS VPN is the intended answer. This one is debated.\n\nWhy the others are wrong:\n• Redshift is a data warehouse.\n• API Gateway publishes APIs and does not connect networks.\n• The real service is 'AWS Direct Connect'; the wrong name is why this option is usually treated as incorrect.",
    "service": "AWS Site-to-Site VPN",
    "source": "T1-Q71"
  },
  {
    "id": 72,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to reduce the physical compute footprint that developers use to run code. Which service would meet that need by enabling serverless architectures?",
    "options": [
      "Amazon Elastic Compute Cloud (Amazon EC2)",
      "AWS Lambda",
      "Amazon DynamoDB",
      "AWS CodeCommit"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Lambda runs code without provisioning or managing servers, so it is the core of serverless architectures and removes the compute footprint.\n\nWhy the others are wrong:\n• EC2 means managing virtual servers.\n• DynamoDB is a serverless database, but it does not run developer code.\n• CodeCommit is a source code repository.",
    "service": "AWS Lambda",
    "source": "T1-Q72"
  },
  {
    "id": 73,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service provides alerts when an AWS event may impact a company's AWS resources?",
    "options": [
      "AWS Personal Health Dashboard",
      "AWS Service Health Dashboard",
      "AWS Trusted Advisor",
      "AWS Infrastructure Event Management"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Personal Health Dashboard (now part of the AWS Health Dashboard, under 'Your account health') sends alerts and guidance when AWS events may affect your specific resources.\n\nWhy the others are wrong:\n• The Service Health Dashboard shows the general status of AWS services, not your own resources.\n• Trusted Advisor gives best-practice recommendations, not event alerts.\n• Infrastructure Event Management is a support offering for planned events such as launches.",
    "service": "AWS Health Dashboard",
    "source": "T1-Q73"
  },
  {
    "id": 74,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which of the following are categories of AWS Trusted Advisor?",
    "options": [
      "Fault Tolerance",
      "Instance Usage",
      "Infrastructure",
      "Performance",
      "Storage Capacity"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Trusted Advisor's categories are Cost Optimization, Performance, Security, Fault Tolerance, Service Limits (now Service Quotas), and Operational Excellence.\n\nWhy the others are wrong:\n• 'Instance Usage' is not a category.\n• 'Infrastructure' is not a category.\n• 'Storage Capacity' is not a category.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q74"
  },
  {
    "id": 75,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which task is AWS responsible for in the shared responsibility model for security and compliance?",
    "options": [
      "Granting access to individuals and services",
      "Encrypting data in transit",
      "Updating Amazon EC2 host firmware",
      "Updating operating systems"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS is responsible for the physical hosts, including updating the firmware on EC2 host hardware.\n\nWhy the others are wrong:\n• Granting access through IAM is the customer's job.\n• Encrypting data in transit is configured by the customer.\n• Guest operating system updates on EC2 are the customer's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q75"
  },
  {
    "id": 76,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Where should a company go to search software listings from independent software vendors to find, test, buy and deploy software that runs on AWS?",
    "options": [
      "AWS Marketplace",
      "Amazon Lumberyard",
      "AWS Artifact",
      "Amazon CloudSearch"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Marketplace is a curated digital catalog where you can find, test, buy, and deploy software from independent software vendors that runs on AWS.\n\nWhy the others are wrong:\n• Amazon Lumberyard was a game engine (now discontinued).\n• AWS Artifact provides compliance reports.\n• Amazon CloudSearch is a managed search service.",
    "service": "AWS Marketplace",
    "source": "T1-Q76"
  },
  {
    "id": 77,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is a benefit of using the AWS Cloud?",
    "options": [
      "Permissive security removes the administrative burden.",
      "Ability to focus on revenue-generating activities.",
      "Control over cloud network hardware.",
      "Choice of specific cloud hardware vendors."
    ],
    "answer": [
      1
    ],
    "explanation": "Because AWS handles the infrastructure, companies can focus on revenue-generating activities that set them apart.\n\nWhy the others are wrong:\n• Security is not permissive; customers still own security in the cloud.\n• Customers do not control AWS network hardware.\n• Customers cannot choose specific hardware vendors.",
    "service": "Benefits of cloud computing",
    "source": "T1-Q77"
  },
  {
    "id": 78,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "When performing a cost analysis that supports physical isolation of a customer workload, which compute hosting model should be accounted for in the Total Cost of Ownership (TCO)?",
    "options": [
      "Dedicated Hosts",
      "Reserved Instances",
      "On-Demand Instances",
      "No Upfront Reserved Instances"
    ],
    "answer": [
      0
    ],
    "explanation": "Dedicated Hosts are physical servers dedicated entirely to one customer, so they give physical isolation and should be priced into the TCO.\n\nWhy the others are wrong:\n• Reserved Instances are a billing discount and can run on shared hardware.\n• On-Demand Instances run on shared hardware by default.\n• No Upfront RIs are still just a payment option, not isolation.",
    "service": "EC2 Dedicated Hosts",
    "source": "T1-Q78"
  },
  {
    "id": 79,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service provides the ability to manage infrastructure as code?",
    "options": [
      "AWS CodePipeline",
      "AWS CodeDeploy",
      "AWS Direct Connect",
      "AWS CloudFormation"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS CloudFormation lets you define infrastructure in JSON or YAML templates and provision it repeatably, which is infrastructure as code.\n\nWhy the others are wrong:\n• CodePipeline orchestrates CI/CD pipelines.\n• CodeDeploy deploys application code.\n• Direct Connect is a dedicated network link.",
    "service": "AWS CloudFormation",
    "source": "T1-Q79"
  },
  {
    "id": 80,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "If a customer needs to audit the change management of AWS resources, which of the following AWS services should the customer use?",
    "options": [
      "AWS Con g",
      "AWS Trusted Advisor",
      "Amazon CloudWatch",
      "Amazon Inspector"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Config records resource configuration changes over time and evaluates them against rules, which makes it the tool for auditing change management.\n\nWhy the others are wrong:\n• Trusted Advisor gives best-practice recommendations.\n• CloudWatch monitors metrics and logs.\n• Amazon Inspector scans for vulnerabilities.",
    "service": "AWS Config",
    "source": "T1-Q80"
  },
  {
    "id": 81,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is Amazon CloudWatch?",
    "options": [
      "A code repository with customizable build and team commit features.",
      "A metrics repository with customizable noti cation thresholds and channels.",
      "A security configuration repository with threat analytics.",
      "A rule repository of a web application firewall with automated vulnerability prevention features."
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon CloudWatch collects metrics and logs and lets you set alarms with custom thresholds that notify through channels such as SNS.\n\nWhy the others are wrong:\n• A code repository describes CodeCommit.\n• Threat analytics describes services like GuardDuty or Security Hub.\n• Web application firewall rules describe AWS WAF.",
    "service": "Amazon CloudWatch",
    "source": "T1-Q81"
  },
  {
    "id": 82,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which service allows a company with multiple AWS accounts to combine its usage to obtain volume discounts?",
    "options": [
      "AWS Server Migration Service",
      "AWS Organizations",
      "AWS Budgets",
      "AWS Trusted Advisor"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Organizations consolidated billing combines usage across accounts, so the organization reaches volume pricing tiers sooner.\n\nWhy the others are wrong:\n• Server Migration Service migrated servers (now replaced by AWS Application Migration Service).\n• AWS Budgets tracks spending against limits.\n• Trusted Advisor gives recommendations but does not combine usage.",
    "service": "AWS Organizations consolidated billing",
    "source": "T1-Q82"
  },
  {
    "id": 83,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following services could be used to deploy an application to servers running on-premises?",
    "options": [
      "AWS Elastic Beanstalk",
      "AWS OpsWorks",
      "AWS CodeDeploy",
      "AWS Batch",
      "AWS X-Ray"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "AWS CodeDeploy can deploy applications to on-premises servers as well as EC2, and AWS OpsWorks (Chef/Puppet) can manage on-premises instances too. Note that OpsWorks reached end of life in 2024.\n\nWhy the others are wrong:\n• Elastic Beanstalk deploys only to AWS-managed resources.\n• AWS Batch runs batch jobs on AWS compute.\n• AWS X-Ray traces requests; it does not deploy code.",
    "service": "AWS CodeDeploy / AWS OpsWorks",
    "source": "T1-Q83"
  },
  {
    "id": 84,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which Amazon EC2 pricing model adjusts based on supply and demand of EC2 instances?",
    "options": [
      "On-Demand Instances",
      "Reserved Instances",
      "Spot Instances",
      "Convertible Reserved Instances"
    ],
    "answer": [
      2
    ],
    "explanation": "The Spot price changes gradually based on long-term supply and demand for spare EC2 capacity.\n\nWhy the others are wrong:\n• On-Demand prices are fixed per hour or second.\n• Reserved Instance prices are fixed for the term.\n• Convertible RI prices are fixed for the term.",
    "service": "EC2 Spot Instances",
    "source": "T1-Q84"
  },
  {
    "id": 85,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which design principles for cloud architecture are recommended when re-architecting a large monolithic application?",
    "options": [
      "Use manual monitoring.",
      "Use fixed servers.",
      "Implement loose coupling.",
      "Rely on individual components.",
      "Design for scalability."
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "When breaking up a monolith, AWS recommends loose coupling (for example microservices, queues, and APIs) and designing each part to scale on its own.\n\nWhy the others are wrong:\n• Manual monitoring goes against automation best practices.\n• Fixed servers go against the 'disposable resources' principle.\n• Relying on individual components creates single points of failure.",
    "service": "Loose coupling and scalability",
    "source": "T1-Q85"
  },
  {
    "id": 86,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which is the MINIMUM AWS Support plan that allows for one-hour target response time for support cases?",
    "options": [
      "Enterprise",
      "Business",
      "Developer",
      "Basic"
    ],
    "answer": [
      1
    ],
    "explanation": "The Business support plan (renamed Business Support+ in some regions) is the lowest tier with a one-hour response time, for production system down cases.\n\nWhy the others are wrong:\n• Enterprise also has a 1-hour (and faster) response, but it is not the minimum plan.\n• Developer's fastest response is 12 business hours.\n• Basic includes no technical support cases.",
    "service": "AWS Support plans",
    "source": "T1-Q86"
  },
  {
    "id": 87,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Where can AWS compliance and certi cation reports be downloaded?",
    "options": [
      "AWS Artifact",
      "AWS Concierge",
      "AWS Certificate Manager",
      "AWS Trusted Advisor"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Artifact is where you download AWS compliance and certification reports such as SOC, PCI, and ISO.\n\nWhy the others are wrong:\n• 'AWS Concierge' is an Enterprise Support billing team, not a report portal.\n• Certificate Manager handles SSL/TLS certificates.\n• Trusted Advisor gives best-practice checks.",
    "service": "AWS Artifact",
    "source": "T1-Q87"
  },
  {
    "id": 88,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service provides a customized view of the health of specific AWS services that power a customer's workloads running on AWS?",
    "options": [
      "AWS Service Health Dashboard",
      "AWS X-Ray",
      "AWS Personal Health Dashboard",
      "Amazon CloudWatch"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Personal Health Dashboard (now the account view of the AWS Health Dashboard) gives a personalized view of the health of the AWS services that power your own resources.\n\nWhy the others are wrong:\n• The Service Health Dashboard shows the general public status of all services.\n• X-Ray traces application requests.\n• CloudWatch monitors your own metrics, not AWS service health.",
    "service": "AWS Health Dashboard",
    "source": "T1-Q88"
  },
  {
    "id": 89,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the following is an advantage of consolidated billing on AWS?",
    "options": [
      "Volume pricing qualification",
      "Shared access permissions",
      "Multiple bills per account",
      "Eliminates the need for tagging"
    ],
    "answer": [
      0
    ],
    "explanation": "Consolidated billing combines usage across accounts so they qualify for volume pricing tiers.\n\nWhy the others are wrong:\n• Consolidated billing does not share access permissions between accounts.\n• It produces one bill, not several.\n• Tagging is still needed to break down costs.",
    "service": "Consolidated billing",
    "source": "T1-Q89"
  },
  {
    "id": 90,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following steps should be taken by a customer when conducting penetration testing on AWS?",
    "options": [
      "Conduct penetration testing using Amazon Inspector, and then notify AWS support.",
      "Request and wait for approval from the customer's internal security team, and then conduct testing.",
      "Notify AWS support, and then conduct testing immediately.",
      "Request and wait for approval from AWS support, and then conduct testing."
    ],
    "answer": [
      1
    ],
    "explanation": "Since 2019, AWS customers can run penetration tests against a list of approved services without asking AWS for permission first, as long as they follow the AWS policy. So the customer only needs internal approval. Older study guides give 'request approval from AWS' as the answer, so this question is outdated and debated.\n\nWhy the others are wrong:\n• Amazon Inspector is a vulnerability scanner, and testing does not need AWS notification first.\n• Notifying AWS support is not required for permitted services.\n• Getting AWS approval was the old policy, which no longer applies to permitted services.",
    "service": "AWS penetration testing policy",
    "source": "T1-Q90"
  },
  {
    "id": 91,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following AWS features enables a user to launch a pre-configured Amazon Elastic Compute Cloud (Amazon EC2) instance?",
    "options": [
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon Machine Image",
      "Amazon EC2 Systems Manager",
      "Amazon AppStream 2.0"
    ],
    "answer": [
      1
    ],
    "explanation": "An Amazon Machine Image (AMI) is a template with the operating system and preinstalled software, used to launch pre-configured EC2 instances.\n\nWhy the others are wrong:\n• EBS provides block storage volumes.\n• Systems Manager manages and patches existing instances.\n• AppStream 2.0 streams desktop applications.",
    "service": "Amazon Machine Image (AMI)",
    "source": "T1-Q91"
  },
  {
    "id": 92,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "How would an AWS customer easily apply common access controls to a large set of users?",
    "options": [
      "Apply an IAM policy to an IAM group.",
      "Apply an IAM policy to an IAM role.",
      "Apply the same IAM policy to all IAM users with access to the same workload.",
      "Apply an IAM policy to an Amazon Cognito user pool."
    ],
    "answer": [
      0
    ],
    "explanation": "Attach an IAM policy to an IAM group and add users to it; every member inherits the permissions, so changes are made in one place.\n\nWhy the others are wrong:\n• Roles are assumed temporarily by users, services or apps; they are not a way to manage a large set of users directly.\n• Attaching the same policy to each user works but is hard to maintain and error-prone.\n• Cognito user pools handle sign-in for app end users, not AWS access control for IAM users.",
    "service": "IAM groups",
    "source": "T1-Q92"
  },
  {
    "id": 93,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What technology enables compute capacity to adjust as loads change?",
    "options": [
      "Load balancing",
      "Automatic failover",
      "Round robin",
      "Auto Scaling"
    ],
    "answer": [
      3
    ],
    "explanation": "Auto Scaling adds or removes compute capacity automatically as demand rises and falls.\n\nWhy the others are wrong:\n• Load balancing spreads traffic across existing capacity but does not add or remove it.\n• Automatic failover switches to a standby resource when one fails; it does not track load.\n• Round robin is a traffic distribution method, not a capacity mechanism.",
    "service": "Amazon EC2 Auto Scaling",
    "source": "T1-Q93"
  },
  {
    "id": 94,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services are de ned as global instead of regional?",
    "options": [
      "Amazon Route 53",
      "Amazon EC2",
      "Amazon S3",
      "Amazon CloudFront",
      "Amazon DynamoDB"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Amazon Route 53 and Amazon CloudFront are global services: you do not choose a Region for them and they run from AWS's worldwide edge network.\n\nWhy the others are wrong:\n• Amazon EC2 instances are launched in a specific Region and AZ.\n• Amazon S3 buckets are created in a specific Region (the bucket namespace is global, but the service is regional).\n• DynamoDB tables are regional (Global Tables replicate regional tables).",
    "service": "Global services",
    "source": "T1-Q94"
  },
  {
    "id": 95,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service would you use to obtain compliance reports and certificates?",
    "options": [
      "AWS Artifact",
      "AWS Lambda",
      "Amazon Inspector",
      "AWS Certificate Manager"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Artifact is the self-service portal for downloading AWS compliance reports (SOC, PCI, ISO and more) and certifications, and for accepting agreements such as the BAA.\n\nWhy the others are wrong:\n• Lambda runs code; it has nothing to do with compliance reports.\n• Amazon Inspector scans your workloads for vulnerabilities; it does not provide AWS's audit reports.\n• AWS Certificate Manager issues SSL/TLS certificates, not compliance certificates.",
    "service": "AWS Artifact",
    "source": "T1-Q95"
  },
  {
    "id": 96,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the shared responsibility model, which of the following tasks are the responsibility of the AWS customer?",
    "options": [
      "Ensuring that application data is encrypted at rest",
      "Ensuring that AWS NTP servers are set to the correct time",
      "Ensuring that users have received security training in the use of AWS services",
      "Ensuring that access to data centers is restricted",
      "Ensuring that hardware is disposed of properly"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Customers are responsible for security in the cloud: protecting their data (such as encryption at rest) and making sure their own people are trained to use AWS securely.\n\nWhy the others are wrong:\n• AWS NTP servers are AWS infrastructure, managed by AWS.\n• Physical data center access is controlled by AWS.\n• Hardware disposal is part of AWS's physical security responsibility.",
    "service": "Shared responsibility model",
    "source": "T1-Q96"
  },
  {
    "id": 97,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service can be used to manually launch instances based on resource requirements?",
    "options": [
      "Amazon EBS",
      "Amazon S3",
      "Amazon EC2",
      "Amazon ECS"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon EC2 lets you manually launch virtual server instances, choosing the instance type that matches your CPU, memory, storage and network needs.\n\nWhy the others are wrong:\n• Amazon EBS provides block storage volumes; it does not launch instances.\n• Amazon S3 is object storage.\n• Amazon ECS runs containers; you launch tasks and services, not instances picked to fit resource needs (the question means EC2).",
    "service": "Amazon EC2",
    "source": "T1-Q97"
  },
  {
    "id": 98,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company is migrating an application that is running non-interruptible workloads for a three-year time frame. Which pricing construct would provide the MOST cost-effective solution?",
    "options": [
      "Amazon EC2 Spot Instances",
      "Amazon EC2 Dedicated Instances",
      "Amazon EC2 On-Demand Instances",
      "Amazon EC2 Reserved Instances"
    ],
    "answer": [
      3
    ],
    "explanation": "Reserved Instances (or Savings Plans) give the biggest discount for steady, non-interruptible workloads you commit to for 1 or 3 years. A three-year term matches this workload exactly.\n\nWhy the others are wrong:\n• Spot Instances can be interrupted, so they don't fit non-interruptible workloads.\n• Dedicated Instances cost more and are for isolation or licensing needs.\n• On-Demand is flexible but costs the most over a long, predictable period.",
    "service": "EC2 Reserved Instances",
    "source": "T1-Q98"
  },
  {
    "id": 99,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "The financial benefits of using AWS are:",
    "options": [
      "reduced Total Cost of Ownership (TCO).",
      "increased capital expenditure (capex).",
      "reduced operational expenditure (opex).",
      "deferred payment plans for startups.",
      "business credit lines for stratups."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "AWS lowers your Total Cost of Ownership, and economies of scale plus pay-as-you-go pricing usually also lower operating spend. Note that this question is debated: moving to the cloud turns capex into opex, so some argue opex is not really 'reduced'. Still, A and C is the most widely accepted answer.\n\nWhy the others are wrong:\n• The cloud reduces capital expenditure; it does not increase it.\n• AWS does not offer deferred payment plans as a standard financial benefit.\n• AWS does not provide business credit lines (and 'stratups' is a typo in the source).",
    "service": "Financial benefits of the cloud",
    "source": "T1-Q99"
  },
  {
    "id": 100,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS Cost Management tool allows you to view the most granular data about your AWS bill?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost and Usage report",
      "AWS Billing dashboard"
    ],
    "answer": [
      2
    ],
    "explanation": "The AWS Cost and Usage Report (CUR, now also offered as CUR 2.0 through Data Exports) gives the most detailed billing data available, down to hourly line items per resource.\n\nWhy the others are wrong:\n• Cost Explorer shows visual summaries and trends, but less detail than CUR.\n• AWS Budgets tracks spending against thresholds and sends alerts.\n• The Billing dashboard shows high-level summaries of your bill.",
    "service": "AWS Cost and Usage Report",
    "source": "T1-Q100"
  },
  {
    "id": 101,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following can an AWS customer use to launch a new Amazon Relational Database Service (Amazon RDS) cluster?",
    "options": [
      "AWS Concierge",
      "AWS CloudFormation",
      "Amazon Simple Storage Service (Amazon S3)",
      "Amazon EC2 Auto Scaling",
      "AWS Management Console"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "You can create an RDS database through the AWS Management Console or with infrastructure as code in AWS CloudFormation (as well as the CLI and SDKs).\n\nWhy the others are wrong:\n• AWS Concierge is a billing/account support team for Enterprise customers; it does not launch resources.\n• Amazon S3 stores objects; it cannot create databases.\n• EC2 Auto Scaling scales EC2 instances, not RDS clusters.",
    "service": "Provisioning Amazon RDS",
    "source": "T1-Q101"
  },
  {
    "id": 102,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an AWS Cloud architecture design principle?",
    "options": [
      "Implement single points of failure.",
      "Implement loose coupling.",
      "Implement monolithic design.",
      "Implement vertical scaling."
    ],
    "answer": [
      1
    ],
    "explanation": "Loose coupling is a core AWS design principle: components talk to each other through well-defined interfaces or queues, so a failure or change in one part does not break the rest.\n\nWhy the others are wrong:\n• Single points of failure are what good architecture avoids.\n• Monolithic designs are hard to scale and fail as a whole; AWS recommends breaking them up.\n• AWS favours horizontal scaling (adding more resources) over vertical scaling, which has limits.",
    "service": "Loose coupling",
    "source": "T1-Q102"
  },
  {
    "id": 103,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following security measures protect access to an AWS account?",
    "options": [
      "Enable AWS CloudTrail.",
      "Grant least privilege access to IAM users.",
      "Create one IAM user and share with many developers and users.",
      "Enable Amazon CloudFront.",
      "Activate multi-factor authentication (MFA) for privileged users."
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Granting least privilege limits what each user can do, and MFA for privileged users stops someone who has stolen a password from signing in. Both directly protect account access.\n\nWhy the others are wrong:\n• CloudTrail logs activity for auditing; it records access but does not prevent it.\n• Sharing one IAM user among many people breaks accountability and is a bad practice.\n• CloudFront is a content delivery network, not an account access control.",
    "service": "IAM best practices",
    "source": "T1-Q103"
  },
  {
    "id": 104,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which service provides a hybrid storage service that enables on-premises applications to seamlessly use cloud storage?",
    "options": [
      "Amazon Glacier",
      "AWS Snowball",
      "AWS Storage Gateway",
      "Amazon Elastic Block Storage (Amazon EBS)"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Storage Gateway is a hybrid storage service that lets on-premises applications use AWS cloud storage through file, volume and tape interfaces.\n\nWhy the others are wrong:\n• S3 Glacier (formerly Amazon Glacier) is archive storage in AWS, not a hybrid bridge.\n• Snowball is a physical device for moving large amounts of data offline.\n• Amazon EBS is block storage attached to EC2 instances, not accessible from on-premises.",
    "service": "AWS Storage Gateway",
    "source": "T1-Q104"
  },
  {
    "id": 105,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following services falls under the responsibility of the customer to maintain operating system configuration, security patching, and networking?",
    "options": [
      "Amazon RDS",
      "Amazon EC2",
      "Amazon ElastiCache",
      "AWS Fargate"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon EC2 is infrastructure as a service: the customer manages the guest operating system, its patches, and network settings such as security groups.\n\nWhy the others are wrong:\n• Amazon RDS is managed; AWS patches the OS and database engine.\n• ElastiCache is managed; AWS takes care of the OS.\n• Fargate is serverless compute for containers; AWS manages the underlying hosts.",
    "service": "Shared responsibility model",
    "source": "T1-Q105"
  },
  {
    "id": 106,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an important architectural design principle when designing cloud applications?",
    "options": [
      "Use multiple Availability Zones.",
      "Use tightly coupled components.",
      "Use open source software.",
      "Provision extra capacity."
    ],
    "answer": [
      0
    ],
    "explanation": "Deploying across multiple Availability Zones means that if one AZ fails, the application keeps running in the others.\n\nWhy the others are wrong:\n• Tight coupling makes failures spread; loose coupling is recommended.\n• Open source can be useful but is not an AWS architectural principle.\n• Provisioning extra capacity wastes money; the cloud lets you scale on demand.",
    "service": "High availability",
    "source": "T1-Q106"
  },
  {
    "id": 107,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS support plan includes a dedicated Technical Account Manager?",
    "options": [
      "Developer",
      "Enterprise",
      "Business",
      "Basic"
    ],
    "answer": [
      1
    ],
    "explanation": "The Enterprise Support plan includes a designated Technical Account Manager (TAM). Enterprise On-Ramp (added after this question was written) gives access to a pool of TAMs, but a dedicated TAM is still Enterprise only.\n\nWhy the others are wrong:\n• Developer has no TAM.\n• Business has no TAM.\n• Basic has no technical support at all.",
    "service": "AWS Support plans",
    "source": "T1-Q107"
  },
  {
    "id": 108,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Amazon Relational Database Service (Amazon RDS) offers which of the following benefits over traditional database management?",
    "options": [
      "AWS manages the data stored in Amazon RDS tables.",
      "AWS manages the maintenance of the operating system.",
      "AWS automatically scales up instance types on demand.",
      "AWS manages the database type."
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon RDS is a managed service: AWS handles the operating system, patching, backups and hardware, so you don't have to.\n\nWhy the others are wrong:\n• Customers own and manage the data in their tables.\n• RDS does not change instance types automatically; you choose when to resize (only storage autoscaling is automatic).\n• The customer picks the database engine.",
    "service": "Amazon RDS",
    "source": "T1-Q108"
  },
  {
    "id": 109,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which service is best for storing common database query results, which helps to alleviate database access load?",
    "options": [
      "Amazon Machine Learning",
      "Amazon SQS",
      "Amazon ElastiCache",
      "Amazon EC2 Instance Store"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon ElastiCache is an in-memory cache (Redis/Valkey or Memcached). It stores frequent query results so the database is hit less often.\n\nWhy the others are wrong:\n• Amazon Machine Learning (now SageMaker AI) builds ML models; it is not a cache.\n• Amazon SQS is a message queue.\n• EC2 instance store is temporary disk on one instance, not a shared query cache.",
    "service": "Amazon ElastiCache",
    "source": "T1-Q109"
  },
  {
    "id": 110,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following is a component of the shared responsibility model managed entirely by AWS?",
    "options": [
      "Patching operating system software",
      "Encrypting data",
      "Enforcing multi-factor authentication",
      "Auditing physical data center assets"
    ],
    "answer": [
      3
    ],
    "explanation": "Physical data centers and their assets are managed entirely by AWS, including auditing them.\n\nWhy the others are wrong:\n• OS patching can be the customer's job (for example on EC2).\n• Encrypting data is the customer's responsibility (AWS provides the tools).\n• Enforcing MFA for users is the customer's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q110"
  },
  {
    "id": 111,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which options does AWS make available for customers who want to learn about security in the cloud in an instructor-led setting?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Online Tech Talks",
      "AWS Blog",
      "AWS Forums",
      "AWS Classroom Training"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "AWS Classroom Training is taught by instructors, and AWS Online Tech Talks are live sessions presented by AWS experts. These are the options with an instructor or presenter. This is somewhat debated, since Online Tech Talks are webinars rather than classes, but it is the accepted answer.\n\nWhy the others are wrong:\n• Trusted Advisor is a best-practice checking tool, not training.\n• The AWS Blog is written content you read on your own.\n• AWS Forums (now AWS re:Post) are community Q&A, not instructor-led.",
    "service": "AWS training",
    "source": "T1-Q111"
  },
  {
    "id": 112,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following features can be configured through the Amazon Virtual Private Cloud (Amazon VPC) Dashboard?",
    "options": [
      "Amazon CloudFront distributions",
      "Amazon Route 53",
      "Security Groups",
      "Subnets",
      "Elastic Load Balancing"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "The VPC console is where you manage subnets, security groups, route tables, NACLs, gateways and other networking parts of a VPC.\n\nWhy the others are wrong:\n• CloudFront distributions are managed in the CloudFront console.\n• Route 53 has its own console.\n• Load balancers are managed in the EC2 console.",
    "service": "Amazon VPC",
    "source": "T1-Q112"
  },
  {
    "id": 113,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "If each department within a company has its own AWS account, what is one way to enable consolidated billing?",
    "options": [
      "Use AWS Budgets on each account to pay only to budget.",
      "Contact AWS Support for a monthly bill.",
      "Create an AWS Organization from the payer account and invite the other accounts to join.",
      "Put all invoices into one Amazon Simple Storage Service (Amazon S3) bucket, load data into Amazon Redshift, and then run a billing report."
    ],
    "answer": [
      2
    ],
    "explanation": "Create an organization in AWS Organizations from the management (payer) account and invite the other accounts. They then share one consolidated bill.\n\nWhy the others are wrong:\n• AWS Budgets tracks spending; it does not combine bills.\n• AWS Support does not produce a combined bill on request.\n• Running reports on invoices in Redshift does not create consolidated billing.",
    "service": "AWS Organizations consolidated billing",
    "source": "T1-Q113"
  },
  {
    "id": 114,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "How do customers benefit from Amazon's massive economies of scale?",
    "options": [
      "Periodic price reductions as the result of Amazon's operational efficiencies",
      "New Amazon EC2 instance types providing the latest hardware",
      "The ability to scale up and down when needed",
      "Increased reliability in the underlying hardware of Amazon EC2 instances"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS buys and runs infrastructure at very large scale, which lowers its costs. It passes those savings on as regular price cuts.\n\nWhy the others are wrong:\n• New instance types come from innovation, not economies of scale.\n• Scaling up and down is elasticity.\n• Hardware reliability is not how economies of scale benefit customers.",
    "service": "Economies of scale",
    "source": "T1-Q114"
  },
  {
    "id": 115,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which AWS services can be used to gather information about AWS account activity?",
    "options": [
      "Amazon CloudFront",
      "AWS Cloud9",
      "AWS CloudTrail",
      "AWS CloudHSM",
      "Amazon CloudWatch"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "AWS CloudTrail records API calls and user activity in the account. Amazon CloudWatch collects metrics, logs and events about resources. Together they gather information about account activity.\n\nWhy the others are wrong:\n• CloudFront is a content delivery network.\n• Cloud9 was a cloud IDE (closed to new customers in 2024).\n• CloudHSM provides hardware security modules for key storage.",
    "service": "Monitoring and auditing",
    "source": "T1-Q115"
  },
  {
    "id": 116,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following common IT tasks can AWS cover to free up company IT resources?",
    "options": [
      "Patching databases software",
      "Testing application releases",
      "Backing up databases",
      "Creating database schema",
      "Running penetration tests"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "With managed services such as Amazon RDS, AWS takes over undifferentiated tasks like patching database software and running backups.\n\nWhy the others are wrong:\n• Testing your application releases is your own job.\n• Database schema design depends on your application and is your job.\n• Penetration testing your own workloads is your job.",
    "service": "Managed services",
    "source": "T1-Q116"
  },
  {
    "id": 117,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "In which scenario should Amazon EC2 Spot Instances be used?",
    "options": [
      "A company wants to move its main website to AWS from an on-premises web server.",
      "A company has a number of application services whose Service Level Agreement (SLA) requires 99.999% uptime.",
      "A company's heavily used legacy database is currently running on-premises.",
      "A company has a number of infrequent, interruptible jobs that are currently using On-Demand Instances."
    ],
    "answer": [
      3
    ],
    "explanation": "Spot Instances are much cheaper but AWS can take them back at short notice. They are ideal for flexible, interruptible jobs like these.\n\nWhy the others are wrong:\n• A main website needs steady capacity, not instances that can be interrupted.\n• A 99.999% uptime SLA can't depend on interruptible capacity.\n• A heavily used database needs stable instances.",
    "service": "EC2 Spot Instances",
    "source": "T1-Q117"
  },
  {
    "id": 118,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS feature should a customer leverage to achieve high availability of an application?",
    "options": [
      "AWS Direct Connect",
      "Availability Zones",
      "Data centers",
      "Amazon Virtual Private Cloud (Amazon VPC)"
    ],
    "answer": [
      1
    ],
    "explanation": "Running an application across multiple Availability Zones protects it from the failure of a single data center or AZ.\n\nWhy the others are wrong:\n• Direct Connect is a private network link to AWS, not a high-availability feature for apps.\n• Customers don't choose individual data centers; AZs are the unit you design with.\n• A VPC is network isolation; it does not give high availability by itself.",
    "service": "Availability Zones",
    "source": "T1-Q118"
  },
  {
    "id": 119,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which is the minimum AWS Support plan that includes Infrastructure Event Management without additional costs?",
    "options": [
      "Enterprise",
      "Business",
      "Developer",
      "Basic"
    ],
    "answer": [
      0
    ],
    "explanation": "When this question was written, Infrastructure Event Management (IEM) was included at no extra cost only with Enterprise Support; Business customers had to pay for it. It is outdated: Enterprise On-Ramp (launched in 2021) now includes one IEM per year, so Enterprise is no longer the only plan that does.\n\nWhy the others are wrong:\n• Business could buy IEM for an extra fee.\n• Developer does not include IEM.\n• Basic does not include IEM.",
    "service": "AWS Support plans",
    "source": "T1-Q119"
  },
  {
    "id": 120,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service can serve a static website?",
    "options": [
      "Amazon S3",
      "Amazon Route 53",
      "Amazon QuickSight",
      "AWS X-Ray"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon S3 can host a static website (HTML, CSS, JavaScript, images) directly from a bucket.\n\nWhy the others are wrong:\n• Route 53 is DNS; it can point a domain at a site but does not serve the content.\n• QuickSight is a business intelligence dashboard service.\n• X-Ray traces and debugs applications.",
    "service": "Amazon S3 static website hosting",
    "source": "T1-Q120"
  },
  {
    "id": 121,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "How does AWS shorten the time to provision IT resources?",
    "options": [
      "It supplies an online IT ticketing platform for resource requests.",
      "It supports automatic code validation services.",
      "It provides the ability to programmatically provision existing resources.",
      "It automates the resource request process from a company's IT vendor list."
    ],
    "answer": [
      2
    ],
    "explanation": "AWS resources can be created through APIs, the CLI, SDKs and infrastructure as code, so provisioning takes minutes instead of weeks.\n\nWhy the others are wrong:\n• AWS does not provide an IT ticketing platform for resource requests.\n• Code validation does not provision resources.\n• AWS doesn't automate your vendor purchasing; it removes the need for it.",
    "service": "Agility / automation",
    "source": "T1-Q121"
  },
  {
    "id": 122,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "What can AWS edge locations be used for?",
    "options": [
      "Hosting applications",
      "Delivering content closer to users",
      "Running NoSQL database caching services",
      "Reducing traffic on the server by caching responses",
      "Sending noti cation messages to end users"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Edge locations, used by CloudFront, cache content close to users. That cuts latency and reduces load on the origin servers.\n\nWhy the others are wrong:\n• Edge locations do not host whole applications (that happens in Regions).\n• NoSQL caching services like DAX or ElastiCache run in Regions.\n• Notifications are sent by Amazon SNS, which runs in Regions.",
    "service": "Edge locations",
    "source": "T1-Q122"
  },
  {
    "id": 123,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following can limit Amazon Simple Storage Service (Amazon S3) bucket access to specific users?",
    "options": [
      "A public and private key-pair",
      "Amazon Inspector",
      "AWS Identity and Access Management (IAM) policies",
      "Security Groups"
    ],
    "answer": [
      2
    ],
    "explanation": "IAM policies (and S3 bucket policies) can allow or deny bucket access for specific users.\n\nWhy the others are wrong:\n• Key pairs are used to sign in to EC2 instances, not to control S3 access.\n• Amazon Inspector is a vulnerability scanner.\n• Security groups control network traffic to resources like EC2, not S3 bucket access.",
    "service": "IAM policies / S3 access control",
    "source": "T1-Q123"
  },
  {
    "id": 124,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A solution that is able to support growth in users, traffic, or data size with no drop in performance aligns with which cloud architecture principle?",
    "options": [
      "Think parallel",
      "Implement elasticity",
      "Decouple your components",
      "Design for failure"
    ],
    "answer": [
      1
    ],
    "explanation": "An architecture that handles growth in users, traffic or data without losing performance is scalable and elastic: resources are added as demand grows.\n\nWhy the others are wrong:\n• Think parallel is about running work concurrently.\n• Decoupling reduces dependencies between components.\n• Design for failure is about resilience.",
    "service": "Elasticity / scalability",
    "source": "T1-Q124"
  },
  {
    "id": 125,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company will be moving from an on-premises data center to the AWS Cloud. What would be one financial difference after the move?",
    "options": [
      "Moving from variable operational expense (opex) to upfront capital expense (capex).",
      "Moving from upfront capital expense (capex) to variable capital expense (capex).",
      "Moving from upfront capital expense (capex) to variable operational expense (opex).",
      "Elimination of upfront capital expense (capex) and elimination of variable operational expense (opex)"
    ],
    "answer": [
      2
    ],
    "explanation": "Moving to AWS replaces large upfront capital spending on hardware with pay-as-you-go operational expense.\n\nWhy the others are wrong:\n• This is the reverse of what happens.\n• Pay-as-you-go spending is opex, not variable capex.\n• Operational expenses don't disappear; you still pay for what you use.",
    "service": "Capex vs opex",
    "source": "T1-Q125"
  },
  {
    "id": 126,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How should a customer forecast the future costs for running a new web application?",
    "options": [
      "Amazon Aurora Backtrack",
      "Amazon CloudWatch Billing Alarms",
      "AWS Simple Monthly Calculator",
      "AWS Cost and Usage report"
    ],
    "answer": [
      2
    ],
    "explanation": "Use a pricing calculator to estimate the cost of a new workload before running it. The Simple Monthly Calculator named here was retired; its replacement is the AWS Pricing Calculator.\n\nWhy the others are wrong:\n• Aurora Backtrack rewinds a database to an earlier point in time.\n• Billing alarms warn you about spending that has already happened; they don't forecast a new app.\n• The Cost and Usage Report shows past usage, so it can't help with an app that isn't running yet.",
    "service": "AWS Pricing Calculator",
    "source": "T1-Q126"
  },
  {
    "id": 127,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which is the MINIMUM AWS Support plan that provides technical support through phone calls?",
    "options": [
      "Enterprise",
      "Business",
      "Developer",
      "Basic"
    ],
    "answer": [
      1
    ],
    "explanation": "Business Support is the lowest plan with 24/7 phone, email and chat access to Cloud Support Engineers.\n\nWhy the others are wrong:\n• Enterprise has phone support but is not the minimum.\n• Developer support is email only, during business hours.\n• Basic has no technical support cases.",
    "service": "AWS Support plans",
    "source": "T1-Q127"
  },
  {
    "id": 128,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following tasks is the responsibility of AWS?",
    "options": [
      "Encrypting client-side data",
      "Configuring AWS Identity and Access Management (IAM) roles",
      "Securing the Amazon EC2 hypervisor",
      "Setting user password policies"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS is responsible for securing the virtualization layer, including the EC2 hypervisor, as part of security of the cloud.\n\nWhy the others are wrong:\n• Client-side encryption is done by the customer.\n• IAM roles are set up by the customer.\n• Password policies are set by the customer.",
    "service": "Shared responsibility model",
    "source": "T1-Q128"
  },
  {
    "id": 129,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "One benefit of On-Demand Amazon Elastic Compute Cloud (Amazon EC2) pricing is:",
    "options": [
      "the ability to bid for a lower hourly cost.",
      "paying a daily rate regardless of time used.",
      "paying only for time used.",
      "pre-paying for instances and paying a lower hourly rate."
    ],
    "answer": [
      2
    ],
    "explanation": "With On-Demand you pay only for the compute time you use (per second or per hour), with no long-term commitment.\n\nWhy the others are wrong:\n• Bidding described the old Spot model; Spot no longer uses bids.\n• On-Demand has no daily flat rate.\n• Prepaying for a lower rate describes Reserved Instances.",
    "service": "EC2 On-Demand pricing",
    "source": "T1-Q129"
  },
  {
    "id": 130,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "An administrator needs to rapidly deploy a popular IT solution and start using it immediately. Where can the administrator find assistance?",
    "options": [
      "AWS Well-Architected Framework documentation",
      "Amazon CloudFront",
      "AWS CodeCommit",
      "AWS Quick Start reference deployments"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Quick Starts (now called AWS Partner Solutions) are ready-made reference deployments that use CloudFormation templates to set up popular solutions automatically.\n\nWhy the others are wrong:\n• The Well-Architected Framework is guidance, not a deployment tool.\n• CloudFront is a content delivery network.\n• CodeCommit is a Git repository service.",
    "service": "AWS Quick Starts",
    "source": "T1-Q130"
  },
  {
    "id": 131,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following services is in the category of AWS serverless platform?",
    "options": [
      "Amazon EMR",
      "Elastic Load Balancing",
      "AWS Lambda",
      "AWS Mobile Hub"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Lambda is the core serverless compute service: you run code without provisioning or managing servers.\n\nWhy the others are wrong:\n• Amazon EMR runs big data clusters on EC2 instances (an EMR Serverless option now exists, but classic EMR is not serverless).\n• Elastic Load Balancing distributes traffic; it is not considered part of the serverless platform.\n• Mobile Hub was a console for configuring mobile backends (replaced by AWS Amplify).",
    "service": "AWS Lambda",
    "source": "T1-Q131"
  },
  {
    "id": 132,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which services are parts of the AWS serverless platform?",
    "options": [
      "Amazon EC2, Amazon S3, Amazon Athena",
      "Amazon Kinesis, Amazon SQS, Amazon EMR",
      "AWS Step Functions, Amazon DynamoDB, Amazon SNS",
      "Amazon Athena, Amazon Cognito, Amazon EC2"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Step Functions, Amazon DynamoDB and Amazon SNS are all serverless: there are no servers to manage, and they scale and bill by use.\n\nWhy the others are wrong:\n• Amazon EC2 is not serverless.\n• Amazon EMR is cluster-based, not serverless.\n• Amazon EC2 is not serverless.",
    "service": "AWS serverless platform",
    "source": "T1-Q132"
  },
  {
    "id": 133,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "According to the AWS shared responsibility model, what is the sole responsibility of AWS?",
    "options": [
      "Application security",
      "Edge location management",
      "Patch management",
      "Client-side data"
    ],
    "answer": [
      1
    ],
    "explanation": "Edge locations are AWS global infrastructure, so managing them is solely AWS's job.\n\nWhy the others are wrong:\n• Application security is the customer's job.\n• Patch management is shared (AWS patches infrastructure, customers patch guest OS and apps).\n• Client-side data is the customer's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q133"
  },
  {
    "id": 134,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS IAM feature is used to associate a set of permissions with multiple users?",
    "options": [
      "Multi-factor authentication",
      "Groups",
      "Password policies",
      "Access keys"
    ],
    "answer": [
      1
    ],
    "explanation": "IAM groups let you attach permissions once and apply them to every user in the group.\n\nWhy the others are wrong:\n• MFA adds a second sign-in factor; it does not grant permissions.\n• Password policies set password rules.\n• Access keys are credentials for programmatic access.",
    "service": "IAM groups",
    "source": "T1-Q134"
  },
  {
    "id": 135,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following are benefits of the AWS Cloud?",
    "options": [
      "Unlimited uptime",
      "Elasticity",
      "Agility",
      "Colocation",
      "Capital expenses"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Elasticity lets you scale resources up and down with demand, and agility lets you try things and deliver faster because resources are available in minutes.\n\nWhy the others are wrong:\n• Nothing offers unlimited uptime; AWS publishes SLAs.\n• Colocation means renting data center space, which is not a cloud benefit.\n• The cloud reduces capital expenses.",
    "service": "Benefits of the cloud",
    "source": "T1-Q135"
  },
  {
    "id": 136,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following can a customer use to enable single sign-on (SSO) to the AWS Console?",
    "options": [
      "Amazon Connect",
      "AWS Directory Service",
      "Amazon Pinpoint",
      "Amazon Rekognition"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Directory Service (for example AWS Managed Microsoft AD or AD Connector) can link your corporate directory to AWS for single sign-on to the console. This is outdated: today the recommended answer is AWS IAM Identity Center (successor to AWS SSO), often used with Directory Service.\n\nWhy the others are wrong:\n• Amazon Connect is a cloud contact center.\n• Amazon Pinpoint is a customer messaging and marketing service.\n• Amazon Rekognition analyses images and video.",
    "service": "AWS Directory Service / IAM Identity Center",
    "source": "T1-Q136"
  },
  {
    "id": 137,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What are the multiple, isolated locations within an AWS Region that are connected by low-latency networks called?",
    "options": [
      "AWS Direct Connects",
      "Amazon VPCs",
      "Edge locations",
      "Availability Zones"
    ],
    "answer": [
      3
    ],
    "explanation": "Availability Zones are separate, isolated locations inside a Region, linked by low-latency, high-bandwidth networks.\n\nWhy the others are wrong:\n• Direct Connect is a dedicated network link from on-premises to AWS.\n• VPCs are logically isolated virtual networks.\n• Edge locations are CDN points of presence, mostly outside Regions.",
    "service": "Availability Zones",
    "source": "T1-Q137"
  },
  {
    "id": 138,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following benefits does the AWS Compliance program provide to AWS customers?",
    "options": [
      "It veri es that hosted workloads are automatically compliant with the controls of supported compliance frameworks.",
      "AWS is responsible for the maintenance of common compliance framework documentation.",
      "It assures customers that AWS is maintaining physical security and data protection.",
      "It ensures the use of compliance frameworks that are being used by other cloud providers.",
      "It will adopt new compliance frameworks as they become relevant to customer workloads."
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Through the compliance program AWS maintains the documentation for common frameworks, and third-party audits assure customers that AWS keeps physical security and data protection controls in place. This question is debated; some sources pick option E instead of B, but B and C is the most common answer.\n\nWhy the others are wrong:\n• Workloads are not compliant automatically; customers must configure their own part.\n• AWS's program has nothing to do with what other cloud providers use.\n• AWS does add frameworks over time, but this isn't framed as a core program benefit in the accepted answer.",
    "service": "AWS Compliance program",
    "source": "T1-Q138"
  },
  {
    "id": 139,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following services provides on-demand access to AWS compliance reports?",
    "options": [
      "AWS IAM",
      "AWS Artifact",
      "Amazon GuardDuty",
      "AWS KMS"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Artifact gives on-demand, self-service access to AWS compliance reports and agreements.\n\nWhy the others are wrong:\n• IAM manages users and permissions.\n• GuardDuty detects threats.\n• AWS KMS manages encryption keys.",
    "service": "AWS Artifact",
    "source": "T1-Q139"
  },
  {
    "id": 140,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "As part of the AWS shared responsibility model, which of the following operational controls do users fully inherit from AWS?",
    "options": [
      "Security management of data center",
      "Patch management",
      "Configuration management",
      "User and access management"
    ],
    "answer": [
      0
    ],
    "explanation": "Inherited controls are ones the customer takes over entirely from AWS. Physical and environmental controls, such as data center security, are the classic example.\n\nWhy the others are wrong:\n• Patch management is shared.\n• Configuration management is shared.\n• User and access management is the customer's job.",
    "service": "Inherited controls",
    "source": "T1-Q140"
  },
  {
    "id": 141,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "When comparing AWS Cloud with on-premises Total Cost of Ownership, which expenses must be considered?",
    "options": [
      "Software development",
      "Project management",
      "Storage hardware",
      "Physical servers",
      "Antivirus software license"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "A TCO comparison weighs on-premises infrastructure costs, such as physical servers and storage hardware, against what the same capacity costs on AWS.\n\nWhy the others are wrong:\n• Software development is needed in both environments, so it doesn't change the comparison.\n• Project management is needed either way.\n• Antivirus licences are needed either way.",
    "service": "TCO",
    "source": "T1-Q141"
  },
  {
    "id": 142,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the shared responsibility model, which of the following tasks are the responsibility of the customer?",
    "options": [
      "Maintaining the underlying Amazon EC2 hardware.",
      "Managing the VPC network access control lists.",
      "Encrypting data in transit and at rest.",
      "Replacing failed hard disk drives.",
      "Deploying hardware in different Availability Zones."
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Customers configure their own network controls, such as VPC network ACLs, and are responsible for encrypting their data in transit and at rest.\n\nWhy the others are wrong:\n• Maintaining EC2 hardware is AWS's job.\n• Replacing failed disks is AWS's job.\n• Placing hardware in AZs is AWS's job (customers choose which AZs to deploy into).",
    "service": "Shared responsibility model",
    "source": "T1-Q142"
  },
  {
    "id": 143,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which scenarios represent the concept of elasticity on AWS?",
    "options": [
      "Scaling the number of Amazon EC2 instances based on traffic.",
      "Resizing Amazon RDS instances as business needs change.",
      "Automatically directing traffic to less-utilized Amazon EC2 instances.",
      "Using AWS compliance documents to accelerate the compliance process.",
      "Having the ability to create and govern environments using code."
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "Elasticity means adjusting resources to demand, for example adding or removing EC2 instances as traffic changes, or resizing RDS instances as needs change. Some sources argue for option C, but A and B is the most widely accepted answer.\n\nWhy the others are wrong:\n• Sending traffic to less-busy instances is load balancing, not elasticity.\n• Compliance documents are unrelated to elasticity.\n• Managing environments with code is infrastructure as code.",
    "service": "Elasticity",
    "source": "T1-Q143"
  },
  {
    "id": 144,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "When is it bene cial for a company to use a Spot Instance?",
    "options": [
      "When there is flexibility in when an application needs to run.",
      "When there are mission-critical workloads.",
      "When dedicated capacity is needed.",
      "When an instance should not be stopped."
    ],
    "answer": [
      0
    ],
    "explanation": "Spot Instances suit workloads that can run whenever capacity is available and can cope with interruptions.\n\nWhy the others are wrong:\n• Mission-critical workloads need capacity that won't be taken away.\n• Dedicated capacity calls for Dedicated Hosts/Instances or reservations.\n• Spot Instances can be interrupted at any time.",
    "service": "EC2 Spot Instances",
    "source": "T1-Q144"
  },
  {
    "id": 145,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "A company is considering moving its on-premises data center to AWS. What factors should be included in doing a Total Cost of Ownership (TCO) analysis?",
    "options": [
      "Amazon EC2 instance availability",
      "Power consumption of the data center",
      "Labor costs to replace old servers",
      "Application developer time",
      "Database engine capacity"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "A TCO analysis compares on-premises costs such as power and cooling, and the labour to buy and replace servers, with the cost of running on AWS.\n\nWhy the others are wrong:\n• EC2 instance availability is not a cost factor.\n• Application developer time is similar in both environments.\n• Database engine capacity is a technical sizing detail, not a TCO cost factor.",
    "service": "TCO",
    "source": "T1-Q145"
  },
  {
    "id": 146,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How does AWS charge for AWS Lambda?",
    "options": [
      "Users bid on the maximum price they are willing to pay per hour.",
      "Users choose a 1-, 3- or 5-year upfront payment term.",
      "Users pay for the required permanent storage on a file system or in a database.",
      "Users pay based on the number of requests and consumed compute resources."
    ],
    "answer": [
      3
    ],
    "explanation": "Lambda charges by the number of requests and by the compute time used (duration multiplied by the memory allocated).\n\nWhy the others are wrong:\n• Bidding described old EC2 Spot pricing.\n• Upfront terms apply to Reserved Instances or Savings Plans (and there is no 5-year term).\n• Lambda isn't priced by permanent storage.",
    "service": "AWS Lambda pricing",
    "source": "T1-Q146"
  },
  {
    "id": 147,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What function do security groups serve related Amazon Elastic Compute Cloud (Amazon EC2) instance security?",
    "options": [
      "Act as a virtual firewall for the Amazon EC2 instance.",
      "Secure AWS user accounts with AWS identity and Access Management (IAM) policies.",
      "Provide DDoS protection with AWS Shield.",
      "Use Amazon CloudFront to protect the Amazon EC2 instance."
    ],
    "answer": [
      0
    ],
    "explanation": "Security groups act as a stateful virtual firewall that controls inbound and outbound traffic for EC2 instances.\n\nWhy the others are wrong:\n• IAM policies control user permissions, not instance traffic.\n• AWS Shield provides DDoS protection.\n• CloudFront is a CDN, not what security groups do.",
    "service": "Security groups",
    "source": "T1-Q147"
  },
  {
    "id": 148,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which disaster recovery scenario offers the lowest probability of down time?",
    "options": [
      "Backup and restore",
      "Pilot light",
      "Warm standby",
      "Multi-site active-active"
    ],
    "answer": [
      3
    ],
    "explanation": "Multi-site active-active runs full production in more than one location at once, so it has the lowest downtime (close to zero RTO), though it also costs the most.\n\nWhy the others are wrong:\n• Backup and restore has the longest recovery time.\n• Pilot light needs time to scale up the core services.\n• Warm standby recovers faster than pilot light but still needs a failover and scale-up.",
    "service": "Disaster recovery strategies",
    "source": "T1-Q148"
  },
  {
    "id": 149,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What will help a company perform a cost benefit analysis of migrating to the AWS Cloud?",
    "options": [
      "Cost Explorer",
      "AWS Total Cost of Ownership (TCO) Calculator",
      "AWS Simple Monthly Calculator",
      "AWS Trusted Advisor"
    ],
    "answer": [
      1
    ],
    "explanation": "The AWS TCO Calculator compared on-premises costs with AWS for a migration business case. It has since been retired; AWS now points to Migration Evaluator (and the Pricing Calculator) for this.\n\nWhy the others are wrong:\n• Cost Explorer analyses spending that is already on AWS.\n• The Simple Monthly Calculator (now the AWS Pricing Calculator) estimates AWS costs but doesn't compare them with on-premises costs.\n• Trusted Advisor recommends optimisations for existing AWS resources.",
    "service": "TCO / Migration Evaluator",
    "source": "T1-Q149"
  },
  {
    "id": 150,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which of the following provides the ability to share the cost benefits of Reserved Instances across AWS accounts?",
    "options": [
      "AWS Cost Explorer between AWS accounts",
      "Linked accounts and consolidated billing",
      "Amazon Elastic Compute Cloud (Amazon EC2) Reserved Instance Utilization Report",
      "Amazon EC2 Instance Usage Report between AWS accounts"
    ],
    "answer": [
      1
    ],
    "explanation": "With consolidated billing in AWS Organizations, Reserved Instance discounts (and Savings Plans) are shared across linked accounts.\n\nWhy the others are wrong:\n• Cost Explorer reports on costs but doesn't share discounts.\n• The utilization report shows RI usage; it doesn't share benefits.\n• Usage reports don't share discounts.",
    "service": "Consolidated billing",
    "source": "T1-Q150"
  },
  {
    "id": 151,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company has multiple AWS accounts and wants to simplify and consolidate its billing process. Which AWS service will achieve this?",
    "options": [
      "AWS Cost and Usage Reports",
      "AWS Organizations",
      "AWS Cost Explorer",
      "AWS Budgets"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Organizations gives consolidated billing for multiple accounts: one payment method and one combined bill.\n\nWhy the others are wrong:\n• Cost and Usage Reports give detailed data but don't consolidate billing.\n• Cost Explorer analyses costs.\n• AWS Budgets sets spending alerts.",
    "service": "AWS Organizations",
    "source": "T1-Q151"
  },
  {
    "id": 152,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company is designing an application hosted in a single AWS Region serving end-users spread across the world. The company wants to provide the end-users low latency access to the application data. Which of the following services will help fulfill this requirement?",
    "options": [
      "Amazon CloudFront",
      "AWS Direct Connect",
      "Amazon Route 53 global DNS",
      "Amazon Simple Storage Service (Amazon S3) transfer acceleration"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon CloudFront caches content at edge locations around the world, so users far from the single Region get low-latency access.\n\nWhy the others are wrong:\n• Direct Connect links on-premises networks to AWS; it doesn't help global end users.\n• Route 53 resolves DNS but doesn't bring the data closer to users.\n• S3 Transfer Acceleration speeds up long-distance uploads and downloads to S3, but it isn't the general way to give users low-latency access to application data.",
    "service": "Amazon CloudFront",
    "source": "T1-Q152"
  },
  {
    "id": 153,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following deployment models enables customers to fully trade their capital IT expenses for operational expenses?",
    "options": [
      "On-premises",
      "Hybrid",
      "Cloud",
      "Platform as a service"
    ],
    "answer": [
      2
    ],
    "explanation": "A full cloud deployment lets a company replace all capital IT spending with operational, pay-as-you-go expenses.\n\nWhy the others are wrong:\n• On-premises needs capital investment.\n• Hybrid still keeps some on-premises capital spending.\n• PaaS is a service model, not a deployment model.",
    "service": "Cloud deployment model",
    "source": "T1-Q153"
  },
  {
    "id": 154,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "How is asset management on AWS easier than asset management in a physical data center?",
    "options": [
      "AWS provides a Configuration Management Database that users can maintain.",
      "AWS performs infrastructure discovery scans on the customer's behalf.",
      "Amazon EC2 automatically generates an asset report and places it in the customer's specified Amazon S3 bucket.",
      "Users can gather asset metadata reliably with a few API calls."
    ],
    "answer": [
      3
    ],
    "explanation": "On AWS, everything you have can be listed accurately with a few API calls (for example describe-instances, or AWS Config), so you don't need physical audits.\n\nWhy the others are wrong:\n• AWS does not provide a CMDB for you to maintain.\n• AWS doesn't run discovery scans for you.\n• EC2 doesn't automatically put asset reports in S3.",
    "service": "Asset management via APIs",
    "source": "T1-Q154"
  },
  {
    "id": 155,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What feature of Amazon RDS helps to create globally redundant databases?",
    "options": [
      "Snapshots",
      "Automatic patching and updating",
      "Cross-Region read replicas",
      "Provisioned IOPS"
    ],
    "answer": [
      2
    ],
    "explanation": "Cross-Region read replicas copy a database to other Regions, giving geographic redundancy and disaster recovery.\n\nWhy the others are wrong:\n• Snapshots are backups, not live redundant databases (although they can be copied across Regions).\n• Automatic patching keeps software up to date.\n• Provisioned IOPS is about storage performance.",
    "service": "Amazon RDS cross-Region read replicas",
    "source": "T1-Q155"
  },
  {
    "id": 156,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Using AWS Identity and Access Management (IAM) to grant access only to the resources needed to perform a task is a concept known as:",
    "options": [
      "restricted access.",
      "as-needed access.",
      "least privilege access.",
      "token access."
    ],
    "answer": [
      2
    ],
    "explanation": "Giving only the permissions needed for a task is the principle of least privilege.\n\nWhy the others are wrong:\n• 'Restricted access' is not the AWS term.\n• 'As-needed access' is not the AWS term.\n• 'Token access' is not the AWS term.",
    "service": "Least privilege",
    "source": "T1-Q156"
  },
  {
    "id": 157,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which methods can be used to identify AWS costs by departments?",
    "options": [
      "Enable multi-factor authentication for the AWS account root user.",
      "Create separate accounts for each department.",
      "Use Reserved Instances whenever possible.",
      "Use tags to associate each instance with a particular department.",
      "Pay bills using purchase orders."
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Separate accounts for each department (under AWS Organizations) and cost allocation tags both let you split costs by department.\n\nWhy the others are wrong:\n• MFA is a security control, not cost tracking.\n• Reserved Instances lower costs but don't assign them to departments.\n• How you pay doesn't split costs.",
    "service": "Cost allocation",
    "source": "T1-Q157"
  },
  {
    "id": 158,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the AWS shared responsibility model, customer responsibilities include which one of the following?",
    "options": [
      "Securing the hardware, software, facilities, and networks that run all products and services.",
      "Providing certificates, reports, and other documentation directly to AWS customers under NDA.",
      "Configuring the operating system, network, and firewall.",
      "Obtaining industry certifications and independent third-party attestations."
    ],
    "answer": [
      2
    ],
    "explanation": "Customers configure their guest operating system, network settings and firewalls (security groups, NACLs).\n\nWhy the others are wrong:\n• Securing the underlying infrastructure is AWS's job.\n• Providing reports under NDA (through Artifact) is done by AWS.\n• AWS gets the industry certifications and attestations.",
    "service": "Shared responsibility model",
    "source": "T1-Q158"
  },
  {
    "id": 159,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which managed AWS service provides real-time guidance on AWS security best practices?",
    "options": [
      "AWS X-Ray",
      "AWS Trusted Advisor",
      "Amazon CloudWatch",
      "AWS Systems Manager"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Trusted Advisor checks your account in real time against best practices, including security (open ports, MFA on root, exposed access keys and so on).\n\nWhy the others are wrong:\n• X-Ray traces application requests.\n• CloudWatch monitors metrics and logs.\n• Systems Manager manages and automates operations on resources.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q159"
  },
  {
    "id": 160,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which feature adds elasticity to Amazon EC2 instances to handle the changing demand for workloads?",
    "options": [
      "Resource groups",
      "Lifecycle policies",
      "Application Load Balancer",
      "Amazon EC2 Auto Scaling"
    ],
    "answer": [
      3
    ],
    "explanation": "EC2 Auto Scaling adds or removes instances automatically as demand changes, which gives EC2 workloads elasticity.\n\nWhy the others are wrong:\n• Resource groups organise resources.\n• Lifecycle policies manage things like EBS snapshots or S3 objects.\n• An ALB spreads traffic but doesn't change capacity.",
    "service": "Amazon EC2 Auto Scaling",
    "source": "T1-Q160"
  },
  {
    "id": 161,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the AWS shared responsibility model, customers are responsible for which aspects of security in the cloud?",
    "options": [
      "Visualization management",
      "Hardware management",
      "Encryption management",
      "Facilities management",
      "Firewall management"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "Customers manage security in the cloud, including encryption of their data and firewall settings such as security groups and NACLs.\n\nWhy the others are wrong:\n• Virtualization management (probably what 'Visualization' means here) is AWS's job.\n• Hardware management is AWS's job.\n• Facilities management is AWS's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q161"
  },
  {
    "id": 162,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS hybrid storage service enables on-premises applications to seamlessly use AWS Cloud storage through standard file-storage protocols?",
    "options": [
      "AWS Direct Connect",
      "AWS Snowball",
      "AWS Storage Gateway",
      "AWS Snowball Edge"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Storage Gateway (File Gateway) gives on-premises apps access to cloud storage through standard file protocols like NFS and SMB.\n\nWhy the others are wrong:\n• Direct Connect is a network link, not a storage service.\n• Snowball is a device for transferring data offline.\n• Snowball Edge is also offline transfer and edge computing, not ongoing hybrid file access.",
    "service": "AWS Storage Gateway",
    "source": "T1-Q162"
  },
  {
    "id": 163,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What is a responsibility of AWS in the shared responsibility model?",
    "options": [
      "Updating the network ACLs to block traffic to vulnerable ports.",
      "Patching operating systems running on Amazon EC2 instances.",
      "Updating the firmware on the underlying EC2 hosts.",
      "Updating the security group rules to block traffic to the vulnerable ports."
    ],
    "answer": [
      2
    ],
    "explanation": "AWS maintains the physical hosts that run EC2, including their firmware.\n\nWhy the others are wrong:\n• Network ACLs are set by the customer.\n• Guest OS patching on EC2 is done by the customer.\n• Security group rules are set by the customer.",
    "service": "Shared responsibility model",
    "source": "T1-Q163"
  },
  {
    "id": 164,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which architectural principle is used when deploying an Amazon Relational Database Service (Amazon RDS) instance in Multiple Availability Zone mode?",
    "options": [
      "Implement loose coupling.",
      "Design for failure.",
      "Automate everything that can be automated.",
      "Use services, not servers."
    ],
    "answer": [
      1
    ],
    "explanation": "Multi-AZ RDS keeps a standby in another AZ and fails over automatically, which is the design-for-failure principle.\n\nWhy the others are wrong:\n• Loose coupling is about decoupling components.\n• Automation isn't what Multi-AZ shows.\n• 'Services, not servers' means preferring managed services; that isn't what Multi-AZ shows.",
    "service": "Design for failure",
    "source": "T1-Q164"
  },
  {
    "id": 165,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What does it mean to grant least privilege to AWS IAM users?",
    "options": [
      "It is granting permissions to a single user only.",
      "It is granting permissions using AWS IAM policies only.",
      "It is granting AdministratorAccess policy permissions to trustworthy users.",
      "It is granting only the permissions required to perform a given task."
    ],
    "answer": [
      3
    ],
    "explanation": "Least privilege means granting only the permissions needed to do a specific task.\n\nWhy the others are wrong:\n• It isn't about how many users get access.\n• Least privilege is about scope, not which tool grants it.\n• Granting AdministratorAccess is the opposite of least privilege.",
    "service": "Least privilege",
    "source": "T1-Q165"
  },
  {
    "id": 166,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is a benefit of loose coupling as a principle of cloud architecture design?",
    "options": [
      "It facilitates low-latency request handling.",
      "It allows applications to have dependent work flows.",
      "It prevents cascading failures between different components.",
      "It allows companies to focus on their physical data center operations."
    ],
    "answer": [
      2
    ],
    "explanation": "Loosely coupled components work independently, so one failing does not cascade into the others.\n\nWhy the others are wrong:\n• Loose coupling doesn't specifically lower latency (queues can add some).\n• Loose coupling reduces dependencies.\n• The cloud lets companies move away from running physical data centers.",
    "service": "Loose coupling",
    "source": "T1-Q166"
  },
  {
    "id": 167,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A director has been tasked with investigating hybrid cloud architecture. The company currently accesses AWS over the public internet. Which service will facilitate private hybrid connectivity?",
    "options": [
      "Amazon Virtual Private Cloud (Amazon VPC) NAT Gateway",
      "AWS Direct Connect",
      "Amazon Simple Storage Service (Amazon S3) Transfer Acceleration",
      "AWS Web Application Firewall (AWS WAF)"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Direct Connect provides a dedicated private network link from on-premises to AWS, avoiding the public internet.\n\nWhy the others are wrong:\n• A NAT gateway lets private subnets reach the internet.\n• S3 Transfer Acceleration speeds up S3 transfers over the internet.\n• AWS WAF filters web traffic.",
    "service": "AWS Direct Connect",
    "source": "T1-Q167"
  },
  {
    "id": 168,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company's web application currently has tight dependencies on underlying components, so when one component fails the entire web application fails. Applying which AWS Cloud design principle will address the current design issue?",
    "options": [
      "Implementing elasticity, enabling the application to scale up or scale down as demand changes.",
      "Enabling several EC2 instances to run in parallel to achieve better performance.",
      "Focusing on decoupling components by isolating them and ensuring individual components can function when other components fail.",
      "Doubling EC2 computing resources to increase system fault tolerance."
    ],
    "answer": [
      2
    ],
    "explanation": "Decoupling components so each one can keep working when another fails removes the single dependency chain that brings the whole app down.\n\nWhy the others are wrong:\n• Elasticity is about scaling, not dependencies.\n• Running instances in parallel doesn't remove tight coupling.\n• Doubling resources doesn't fix dependencies between components.",
    "service": "Decoupling",
    "source": "T1-Q168"
  },
  {
    "id": 169,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "How can a customer increase security to AWS account logons?",
    "options": [
      "Configure AWS Certificate Manager",
      "Enable Multi-Factor Authentication (MFA)",
      "Use Amazon Cognito to manage access",
      "Configure a strong password policy",
      "Enable AWS Organizations"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "MFA and a strong password policy both make it harder for attackers to sign in to AWS accounts.\n\nWhy the others are wrong:\n• ACM manages TLS certificates.\n• Cognito handles sign-in for application users, not AWS account logins.\n• Organizations manages multiple accounts; on its own it doesn't harden logins.",
    "service": "IAM sign-in security",
    "source": "T1-Q169"
  },
  {
    "id": 170,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What AWS service would be used to centrally manage AWS access across multiple accounts?",
    "options": [
      "AWS Service Catalog",
      "AWS Con g",
      "AWS Trusted Advisor",
      "AWS Organizations"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Organizations centrally manages multiple accounts, including access guardrails through service control policies (SCPs).\n\nWhy the others are wrong:\n• Service Catalog manages approved product portfolios.\n• AWS Config tracks resource configuration and compliance.\n• Trusted Advisor gives best-practice recommendations.",
    "service": "AWS Organizations",
    "source": "T1-Q170"
  },
  {
    "id": 171,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service can a customer use to set up an alert noti cation when the account is approaching a particular dollar amount?",
    "options": [
      "AWS Cost and Usage reports",
      "AWS Budgets",
      "AWS Cost Explorer",
      "AWS Trusted Advisor"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Budgets sends alerts when actual or forecast costs approach or exceed a threshold you set.\n\nWhy the others are wrong:\n• Cost and Usage Reports give detailed data but no alerts.\n• Cost Explorer analyses and forecasts but isn't built for threshold alerts (it does offer anomaly alerts).\n• Trusted Advisor gives optimisation recommendations.",
    "service": "AWS Budgets",
    "source": "T1-Q171"
  },
  {
    "id": 172,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What can users access from AWS Artifact?",
    "options": [
      "AWS security and compliance documents",
      "A download of configuration management details for all AWS resources",
      "Training materials for AWS services",
      "A security assessment of the applications deployed in the AWS Cloud"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Artifact gives access to AWS security and compliance documents such as SOC and PCI reports, and to agreements.\n\nWhy the others are wrong:\n• Configuration details come from AWS Config.\n• Training is on AWS Skill Builder.\n• Assessing your own applications is done with tools like Amazon Inspector.",
    "service": "AWS Artifact",
    "source": "T1-Q172"
  },
  {
    "id": 173,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which is the MINIMUM AWS Support plan that provides designated Technical Account Managers?",
    "options": [
      "Enterprise",
      "Business",
      "Developer",
      "Basic"
    ],
    "answer": [
      0
    ],
    "explanation": "A designated Technical Account Manager comes only with Enterprise Support. (Enterprise On-Ramp, added later, gives access to a pool of TAMs rather than a designated one.)\n\nWhy the others are wrong:\n• Business has no TAM.\n• Developer has no TAM.\n• Basic has no TAM.",
    "service": "AWS Support plans",
    "source": "T1-Q173"
  },
  {
    "id": 174,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an AWS Well-Architected Framework design principle related to reliability?",
    "options": [
      "Deployment to a single Availability Zone",
      "Ability to recover from failure",
      "Design for cost optimization",
      "Perform operations as code"
    ],
    "answer": [
      1
    ],
    "explanation": "Automatically recovering from failure is a design principle of the Reliability pillar.\n\nWhy the others are wrong:\n• A single AZ is a single point of failure.\n• Cost optimization is a separate pillar.\n• 'Perform operations as code' belongs to the Operational Excellence pillar.",
    "service": "Well-Architected reliability",
    "source": "T1-Q174"
  },
  {
    "id": 175,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which type of AWS storage is ephemeral and is deleted when an instance is stopped or terminated?",
    "options": [
      "Amazon EBS",
      "Amazon EC2 instance store",
      "Amazon EFS",
      "Amazon S3"
    ],
    "answer": [
      1
    ],
    "explanation": "Instance store is temporary block storage physically attached to the host. Its data is lost when the instance is stopped or terminated.\n\nWhy the others are wrong:\n• EBS volumes persist on their own and survive a stop.\n• EFS is persistent shared file storage.\n• S3 is durable object storage.",
    "service": "EC2 instance store",
    "source": "T1-Q175"
  },
  {
    "id": 176,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is an advantage of using the AWS Cloud over a traditional on-premises solution?",
    "options": [
      "Users do not have to guess about future capacity needs.",
      "Users can utilize existing hardware contracts for purchases.",
      "Users can x costs no matter what their traffic is.",
      "Users can avoid audits by using reports from AWS."
    ],
    "answer": [
      0
    ],
    "explanation": "With the cloud you can scale on demand, so you don't have to predict and buy capacity ahead of time.\n\nWhy the others are wrong:\n• Existing hardware contracts don't carry over to AWS.\n• Costs vary with usage; they aren't fixed.\n• AWS reports help with audits but don't remove your own audit duties.",
    "service": "Stop guessing capacity",
    "source": "T1-Q176"
  },
  {
    "id": 177,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following is an AWS-managed compute service?",
    "options": [
      "Amazon SWF",
      "Amazon EC2",
      "AWS Lambda",
      "Amazon Aurora"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Lambda is a fully managed compute service: AWS runs and scales the servers that execute your code.\n\nWhy the others are wrong:\n• SWF is a workflow coordination service.\n• EC2 is compute that you manage yourself (IaaS).\n• Aurora is a database.",
    "service": "AWS Lambda",
    "source": "T1-Q177"
  },
  {
    "id": 178,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an important architectural principle when designing cloud applications?",
    "options": [
      "Store data and backups in the same region.",
      "Design tightly coupled system components.",
      "Avoid multi-threading.",
      "Design for failure"
    ],
    "answer": [
      3
    ],
    "explanation": "Design for failure: assume components will fail and build in redundancy and automatic recovery.\n\nWhy the others are wrong:\n• Keeping backups in the same Region risks losing both together.\n• Tight coupling should be avoided.\n• Multi-threading and parallelism are encouraged, not avoided.",
    "service": "Design for failure",
    "source": "T1-Q178"
  },
  {
    "id": 179,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which mechanism allows developers to access AWS services from application code?",
    "options": [
      "AWS Software Development Kit",
      "AWS Management Console",
      "AWS CodePipeline",
      "AWS Con g"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS SDKs give language-specific libraries for calling AWS services from application code.\n\nWhy the others are wrong:\n• The Management Console is a web UI for people.\n• CodePipeline is a CI/CD service.\n• AWS Config tracks resource configuration.",
    "service": "AWS SDKs",
    "source": "T1-Q179"
  },
  {
    "id": 180,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which Amazon EC2 pricing model is the MOST cost efficient for an uninterruptible workload that runs once a year for 24 hours?",
    "options": [
      "On-Demand Instances",
      "Reserved Instances",
      "Spot Instances",
      "Dedicated Instances"
    ],
    "answer": [
      0
    ],
    "explanation": "A workload that runs only 24 hours a year is best on On-Demand: no commitment, and it can't be interrupted.\n\nWhy the others are wrong:\n• Reserved Instances need a 1- or 3-year commitment, which is wasteful for one day a year.\n• Spot Instances can be interrupted.\n• Dedicated Instances cost more.",
    "service": "EC2 On-Demand pricing",
    "source": "T1-Q180"
  },
  {
    "id": 181,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following services is a MySQL-compatible database that automatically grows storage as needed?",
    "options": [
      "Amazon Elastic Compute Cloud (Amazon EC2)",
      "Amazon Relational Database Service (Amazon RDS) for MySQL",
      "Amazon Lightsail",
      "Amazon Aurora"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Aurora is MySQL- and PostgreSQL-compatible, and its storage grows automatically in 10 GB steps up to 128 TiB.\n\nWhy the others are wrong:\n• EC2 is compute, not a database service.\n• RDS for MySQL now has optional storage autoscaling, but Aurora is the service whose storage always grows automatically (the intended answer).\n• Lightsail offers simple managed databases without automatic storage growth.",
    "service": "Amazon Aurora",
    "source": "T1-Q181"
  },
  {
    "id": 182,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon Virtual Private Cloud (Amazon VPC) feature enables users to connect two VPCs together?",
    "options": [
      "Amazon VPC endpoints",
      "Amazon Elastic Compute Cloud (Amazon EC2) ClassicLink",
      "Amazon VPC peering",
      "AWS Direct Connect"
    ],
    "answer": [
      2
    ],
    "explanation": "VPC peering connects two VPCs privately so they can communicate as if on the same network.\n\nWhy the others are wrong:\n• VPC endpoints connect privately to AWS services.\n• ClassicLink linked EC2-Classic instances to a VPC (now retired).\n• Direct Connect links on-premises networks to AWS.",
    "service": "VPC peering",
    "source": "T1-Q182"
  },
  {
    "id": 183,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which service's PRIMARY purpose is software version control?",
    "options": [
      "Amazon CodeStar",
      "AWS Command Line Interface (AWS CLI)",
      "Amazon Cognito",
      "AWS CodeCommit"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS CodeCommit is a managed, private Git repository service, so its main job is source and version control.\n\nWhy the others are wrong:\n• CodeStar was a project dashboard that tied dev tools together (now discontinued), not a version control system.\n• The AWS CLI is a command-line tool for managing AWS services.\n• Cognito handles user sign-up, sign-in and identity for apps.",
    "service": "AWS CodeCommit",
    "source": "T1-Q183"
  },
  {
    "id": 184,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company is considering migrating its applications to AWS. The company wants to compare the cost of running the workload on-premises to running the equivalent workload on the AWS platform. Which tool can be used to perform this comparison?",
    "options": [
      "AWS Simple Monthly Calculator",
      "AWS Total Cost of Ownership (TCO) Calculator",
      "AWS Billing and Cost Management console",
      "Cost Explorer"
    ],
    "answer": [
      1
    ],
    "explanation": "The TCO Calculator was built to compare the cost of running a workload on-premises with running it on AWS. It has since been retired; today AWS Migration Evaluator and the AWS Pricing Calculator cover this.\n\nWhy the others are wrong:\n• The Simple Monthly Calculator (now AWS Pricing Calculator) estimated AWS costs only, with no on-premises comparison.\n• The Billing and Cost Management console shows actual AWS bills, not on-premises costs.\n• Cost Explorer analyzes AWS spending you already have.",
    "service": "AWS TCO Calculator / Migration Evaluator",
    "source": "T1-Q184"
  },
  {
    "id": 185,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service provides a secure, fast, and cost-effective way to migrate or transport exabyte-scale datasets into AWS?",
    "options": [
      "AWS Batch",
      "AWS Snowball",
      "AWS Migration Hub",
      "AWS Snowmobile"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Snowmobile was a truck-sized shipping container that moved up to 100 PB per trip, made for exabyte-scale migrations. It has since been retired, but it is the answer this question intends.\n\nWhy the others are wrong:\n• AWS Batch runs batch computing jobs; it does not move data.\n• Snowball devices hold terabytes each, fine for petabytes but not exabytes.\n• Migration Hub tracks migration progress; it does not move data itself.",
    "service": "AWS Snowmobile",
    "source": "T1-Q185"
  },
  {
    "id": 186,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which of the following BEST describe the AWS pricing model?",
    "options": [
      "Fixed-term",
      "Pay-as-you-go",
      "Colocation",
      "Planned",
      "Variable cost"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "AWS charges pay-as-you-go: you pay only for what you use, so your spending is a variable cost that goes up and down with usage rather than a fixed upfront investment.\n\nWhy the others are wrong:\n• Fixed-term contracts are not required (they are optional for discounts like Reserved Instances).\n• Colocation means renting rack space in someone else's data center, which is not AWS's model.\n• \"Planned\" is not an AWS pricing model.",
    "service": "AWS pricing model",
    "source": "T1-Q186"
  },
  {
    "id": 187,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which load balancer types are available with Elastic Load Balancing (ELB)?",
    "options": [
      "Public load balancers with AWS Application Auto Scaling capabilities",
      "F5 Big-IP and Citrix NetScaler load balancers",
      "Classic Load Balancers",
      "Cross-zone load balancers with public and private IPs",
      "Application Load Balancers"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "ELB offers Application, Network, Gateway and Classic Load Balancers. Of the options listed, only Classic and Application Load Balancers are real ELB types.\n\nWhy the others are wrong:\n• This is not an ELB type; scaling is handled by Auto Scaling, not by a load balancer type.\n• F5 and Citrix are third-party products, which you could get from AWS Marketplace, not ELB types.\n• Cross-zone load balancing is a setting on a load balancer, not a load balancer type.",
    "service": "Elastic Load Balancing",
    "source": "T1-Q187"
  },
  {
    "id": 188,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Why should a company choose AWS instead of a traditional data center?",
    "options": [
      "AWS provides users with full control over the underlying resources.",
      "AWS does not require long-term contracts and provides a pay-as-you-go model.",
      "AWS offers edge locations in every country, supporting global reach.",
      "AWS has no limits on the number of resources that can be created."
    ],
    "answer": [
      1
    ],
    "explanation": "AWS lets you pay only for what you use, with no long-term contract, which turns large upfront capital spending into variable spending.\n\nWhy the others are wrong:\n• Customers do not control the physical hardware underneath; AWS manages it.\n• There are edge locations in many countries, but not every country.\n• Accounts have service quotas (limits) on resources.",
    "service": "Cloud value proposition",
    "source": "T1-Q188"
  },
  {
    "id": 189,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which solution provides the FASTEST application response times to frequently accessed data to users in multiple AWS Regions?",
    "options": [
      "AWS CloudTrail across multiple Availability Zones",
      "Amazon CloudFront to edge locations",
      "AWS CloudFormation in multiple regions",
      "A virtual private gateway over AWS Direct Connect"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudFront caches frequently accessed content at edge locations close to users around the world, which gives the lowest response times.\n\nWhy the others are wrong:\n• CloudTrail records API activity; it does not speed up access to data.\n• CloudFormation provisions infrastructure; it does not cache or deliver content.\n• A virtual private gateway over Direct Connect links an on-premises network to AWS; it does not help end users worldwide.",
    "service": "Amazon CloudFront",
    "source": "T1-Q189"
  },
  {
    "id": 190,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service provides a self-service portal for on-demand access to AWS compliance reports?",
    "options": [
      "AWS Con g",
      "AWS Certificate Manager",
      "Amazon Inspector",
      "AWS Artifact"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Artifact is a self-service portal where you can download AWS compliance reports (such as SOC and PCI) and agreements on demand.\n\nWhy the others are wrong:\n• AWS Config tracks resource configuration and compliance with rules you set, not AWS's audit reports.\n• Certificate Manager issues and manages SSL/TLS certificates.\n• Amazon Inspector scans workloads for vulnerabilities.",
    "service": "AWS Artifact",
    "source": "T1-Q190"
  },
  {
    "id": 191,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following AWS services can be used to run a self-managed database?",
    "options": [
      "Amazon Route 53",
      "AWS X-Ray",
      "AWS Snowmobile",
      "Amazon Elastic Compute Cloud (Amazon EC2)"
    ],
    "answer": [
      3
    ],
    "explanation": "On EC2 you control the operating system, so you can install, run and manage any database software yourself.\n\nWhy the others are wrong:\n• Route 53 is a DNS service.\n• X-Ray traces requests through applications.\n• Snowmobile was a data transport service.",
    "service": "Amazon EC2",
    "source": "T1-Q191"
  },
  {
    "id": 192,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What exclusive benefit is provided to users with Enterprise Support?",
    "options": [
      "Access to a Technical Project Manager",
      "Access to a Technical Account Manager",
      "Access to a Cloud Support Engineer",
      "Access to a Solutions Architect"
    ],
    "answer": [
      1
    ],
    "explanation": "A designated Technical Account Manager (TAM) comes with Enterprise Support (Enterprise On-Ramp gives access to a pool of TAMs). When this question was written, a TAM was exclusive to Enterprise.\n\nWhy the others are wrong:\n• \"Technical Project Manager\" is not an AWS Support benefit.\n• Cloud Support Engineers answer cases on Business plans too, so they are not exclusive to Enterprise.\n• Solutions Architects are not a feature tied to one Support plan.",
    "service": "AWS Enterprise Support",
    "source": "T1-Q192"
  },
  {
    "id": 193,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "How can a user protect against AWS service disruptions if a natural disaster affects an entire geographic area?",
    "options": [
      "Deploy applications across multiple Availability Zones within an AWS Region.",
      "Use a hybrid cloud computing deployment model within the geographic area.",
      "Deploy applications across multiple AWS Regions.",
      "Store application artifacts using AWS Artifact and replicate them across multiple AWS Regions."
    ],
    "answer": [
      2
    ],
    "explanation": "Regions are far apart from each other, so spreading an application across several Regions keeps it running even if a disaster hits a whole area.\n\nWhy the others are wrong:\n• Availability Zones in one Region are close enough that a wide regional disaster could hit all of them.\n• A hybrid setup in the same area is still exposed to the same disaster.\n• AWS Artifact holds compliance reports, not application artifacts.",
    "service": "AWS Regions",
    "source": "T1-Q193"
  },
  {
    "id": 194,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "How does AWS MOST effectively reduce computing costs for a growing start-up company?",
    "options": [
      "It provides on-demand resources for peak usage.",
      "It automates the provisioning of individual developer environments.",
      "It automates customer relationship management.",
      "It implements a fixed monthly computing budget."
    ],
    "answer": [
      0
    ],
    "explanation": "A start-up can pay for extra resources only when it needs them at peak, instead of buying hardware sized for peak that sits idle the rest of the time.\n\nWhy the others are wrong:\n• Automated developer environments save time but are not the main cost benefit.\n• AWS does not automate customer relationship management.\n• AWS uses variable, usage-based pricing, not a fixed monthly budget.",
    "service": "On-demand capacity",
    "source": "T1-Q194"
  },
  {
    "id": 195,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A startup is working on a new application that needs to go to market quickly. The application requirements may need to be adjusted in the near future. Which of the following is a characteristic of the AWS Cloud that would meet this specific need?",
    "options": [
      "Elasticity",
      "Reliability",
      "Performance",
      "Agility"
    ],
    "answer": [
      3
    ],
    "explanation": "Agility means you can try ideas, build and change things quickly because resources are available in minutes. This fits fast time to market and changing requirements.\n\nWhy the others are wrong:\n• Elasticity means adjusting capacity to match demand, not changing requirements.\n• Reliability is about recovering from failures.\n• Performance is about speed and efficiency, not speed of change.",
    "service": "Agility",
    "source": "T1-Q195"
  },
  {
    "id": 196,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS Support plan provides a full set of AWS Trusted Advisor checks?",
    "options": [
      "Business and Developer Support",
      "Business and Basic Support",
      "Enterprise and Developer Support",
      "Enterprise and Business Support"
    ],
    "answer": [
      3
    ],
    "explanation": "The full set of Trusted Advisor checks comes with Business and Enterprise Support (Enterprise On-Ramp too, today). Basic and Developer get only the core checks.\n\nWhy the others are wrong:\n• Developer Support gets only the core checks.\n• Basic Support gets only the core checks.\n• Developer Support gets only the core checks.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q196"
  },
  {
    "id": 197,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following services have Distributed Denial of Service (DDoS) mitigation features?",
    "options": [
      "AWS WAF",
      "Amazon DynamoDB",
      "Amazon EC2",
      "Amazon CloudFront",
      "Amazon Inspector"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "CloudFront spreads traffic across a global edge network and includes AWS Shield Standard. AWS WAF can filter and rate-limit malicious requests at layer 7. Both help mitigate DDoS attacks.\n\nWhy the others are wrong:\n• DynamoDB is a database without dedicated DDoS mitigation features.\n• EC2 instances are the thing being protected; they do not provide DDoS mitigation themselves.\n• Inspector scans for vulnerabilities; it does not stop DDoS traffic.",
    "service": "AWS Shield / AWS WAF / CloudFront",
    "source": "T1-Q197"
  },
  {
    "id": 198,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "When building a cloud Total Cost of Ownership (TCO) model, which cost elements should be considered for workloads running on AWS?",
    "options": [
      "Compute costs",
      "Facilities costs",
      "Storage costs",
      "Data transfer costs",
      "Network infrastructure costs",
      "Hardware lifecycle costs"
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "On AWS, your costs come mainly from compute, storage and data transfer. Facilities, network gear and hardware lifecycle are AWS's costs and are already part of the service price. This one is somewhat debated, but compute, storage and data transfer is the most widely accepted answer.\n\nWhy the others are wrong:\n• Facilities are an on-premises cost; AWS covers them.\n• Network infrastructure hardware is AWS's responsibility.\n• Replacing hardware over time is handled by AWS.",
    "service": "TCO for AWS workloads",
    "source": "T1-Q198"
  },
  {
    "id": 199,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What time-savings advantage is offered with the use of Amazon Rekognition?",
    "options": [
      "Amazon Rekognition provides automatic watermarking of images.",
      "Amazon Rekognition provides automatic detection of objects appearing in pictures.",
      "Amazon Rekognition provides the ability to resize millions of images automatically.",
      "Amazon Rekognition uses Amazon Mechanical Turk to allow humans to bid on object detection jobs."
    ],
    "answer": [
      1
    ],
    "explanation": "Rekognition uses machine learning to find objects, people, text and scenes in images and video automatically, which saves the time of tagging them by hand.\n\nWhy the others are wrong:\n• Rekognition does not add watermarks.\n• Rekognition does not resize images.\n• Mechanical Turk is a separate human-workforce service; Rekognition is automated.",
    "service": "Amazon Rekognition",
    "source": "T1-Q199"
  },
  {
    "id": 200,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "When comparing AWS with on-premises Total Cost of Ownership (TCO), what costs are included?",
    "options": [
      "Data center security",
      "Business analysis",
      "Project management",
      "Operating system administration"
    ],
    "answer": [
      0
    ],
    "explanation": "A TCO comparison covers infrastructure costs such as servers, storage, network, facilities, power and data center security. These are things you pay for on-premises that AWS includes in its prices. The answer is somewhat debated, but data center security is the most accepted.\n\nWhy the others are wrong:\n• Business analysis is a project cost that stays the same either way.\n• Project management is not an infrastructure cost in the comparison.\n• OS administration is still the customer's job on EC2, so it is usually left out.",
    "service": "TCO comparison",
    "source": "T1-Q200"
  },
  {
    "id": 201,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "According to the AWS shared responsibility model, what is AWS responsible for?",
    "options": [
      "Configuring Amazon VPC",
      "Managing application code",
      "Maintaining application traffic",
      "Managing the network infrastructure"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS is responsible for security OF the cloud, which includes the physical network infrastructure, hardware and facilities.\n\nWhy the others are wrong:\n• The customer configures their own VPC.\n• Application code belongs to the customer.\n• The customer manages how traffic flows to their applications.",
    "service": "Shared responsibility model",
    "source": "T1-Q201"
  },
  {
    "id": 202,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which service should be used to estimate the costs of running a new project on AWS?",
    "options": [
      "AWS TCO Calculator",
      "AWS Simple Monthly Calculator",
      "AWS Cost Explorer API",
      "AWS Budgets"
    ],
    "answer": [
      1
    ],
    "explanation": "The Simple Monthly Calculator (now the AWS Pricing Calculator) estimates what planned AWS resources will cost, which fits a new project.\n\nWhy the others are wrong:\n• The TCO Calculator compared on-premises with AWS; it was not meant for estimating a new project.\n• The Cost Explorer API returns past and forecast spending for usage that already exists.\n• AWS Budgets tracks spending against a budget; it does not estimate a new design.",
    "service": "AWS Pricing Calculator",
    "source": "T1-Q202"
  },
  {
    "id": 203,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS tool will identify security groups that grant unrestricted Internet access to a limited list of ports?",
    "options": [
      "AWS Organizations",
      "AWS Trusted Advisor",
      "AWS Usage Report",
      "Amazon EC2 dashboard"
    ],
    "answer": [
      1
    ],
    "explanation": "Trusted Advisor has a security check that flags security groups allowing unrestricted access (0.0.0.0/0) to specific ports.\n\nWhy the others are wrong:\n• Organizations manages multiple accounts.\n• Usage reports show consumption, not security problems.\n• The EC2 dashboard lists security groups but does not flag risky ones.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q203"
  },
  {
    "id": 204,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service can be used to generate alerts based on an estimated monthly bill?",
    "options": [
      "AWS Con g",
      "Amazon CloudWatch",
      "AWS X-Ray",
      "AWS CloudTrail"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudWatch billing alarms watch the EstimatedCharges metric and alert you when the estimated bill goes over a threshold. AWS Budgets can do this too.\n\nWhy the others are wrong:\n• AWS Config tracks resource configurations.\n• X-Ray traces application requests.\n• CloudTrail logs API activity.",
    "service": "Amazon CloudWatch billing alarms",
    "source": "T1-Q204"
  },
  {
    "id": 205,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which Amazon EC2 pricing model offers the MOST signi cant discount when compared to On-Demand Instances?",
    "options": [
      "Partial Upfront Reserved Instances for a 1-year term",
      "All Upfront Reserved Instances for a 1-year term",
      "All Upfront Reserved Instances for a 3-year term",
      "No Upfront Reserved Instances for a 3-year term"
    ],
    "answer": [
      2
    ],
    "explanation": "The biggest RI discount comes from the longest term (3 years) paid fully upfront.\n\nWhy the others are wrong:\n• Partial Upfront for 1 year gives a smaller discount.\n• A 1-year term gives less discount than a 3-year term.\n• No Upfront gives less discount than All Upfront for the same term.",
    "service": "Reserved Instances",
    "source": "T1-Q205"
  },
  {
    "id": 206,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following is the responsibility of AWS?",
    "options": [
      "Setting up AWS Identity and Access Management (IAM) users and groups",
      "Physically destroying storage media at end of life",
      "Patching guest operating systems",
      "Configuring security settings on Amazon EC2 instances"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS handles physical security, which includes securely destroying storage media at end of life.\n\nWhy the others are wrong:\n• Creating IAM users and groups is the customer's job.\n• Patching the guest OS on EC2 is the customer's job.\n• EC2 security settings, such as security groups, are the customer's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q206"
  },
  {
    "id": 207,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an advantage of using AWS?",
    "options": [
      "AWS audits user data.",
      "Data is automatically secure.",
      "There is no guessing on capacity needs.",
      "AWS manages compliance needs."
    ],
    "answer": [
      2
    ],
    "explanation": "On AWS you can scale up and down as needed, so you no longer have to guess how much capacity to buy.\n\nWhy the others are wrong:\n• AWS does not audit customer data.\n• Security is shared; customers still need to secure their own data.\n• AWS provides compliant infrastructure, but customers are still responsible for their own compliance.",
    "service": "Stop guessing capacity",
    "source": "T1-Q207"
  },
  {
    "id": 208,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service would a customer use with a static website to achieve lower latency and high transfer speeds?",
    "options": [
      "AWS Lambda",
      "Amazon DynamoDB Accelerator",
      "Amazon Route 53",
      "Amazon CloudFront"
    ],
    "answer": [
      3
    ],
    "explanation": "CloudFront caches static website content at edge locations, which lowers latency and speeds up delivery.\n\nWhy the others are wrong:\n• Lambda runs code; it does not deliver content from the edge.\n• DynamoDB Accelerator (DAX) is a cache for DynamoDB tables.\n• Route 53 resolves DNS but does not cache or deliver content.",
    "service": "Amazon CloudFront",
    "source": "T1-Q208"
  },
  {
    "id": 209,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which services manage and automate application deployments on AWS?",
    "options": [
      "AWS Elastic Beanstalk",
      "AWS CodeCommit",
      "AWS Data Pipeline",
      "AWS CloudFormation",
      "AWS Con g"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Elastic Beanstalk deploys and manages applications automatically, and CloudFormation automates provisioning and deployment from templates.\n\nWhy the others are wrong:\n• CodeCommit stores source code; it does not deploy.\n• Data Pipeline moves and processes data.\n• AWS Config tracks configurations.",
    "service": "Elastic Beanstalk / CloudFormation",
    "source": "T1-Q209"
  },
  {
    "id": 210,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A user wants guidance on possible savings when migrating from on-premises to AWS. Which tool is suitable for this scenario?",
    "options": [
      "AWS Budgets",
      "Cost Explorer",
      "AWS Total Cost of Ownership (TCO) Calculator",
      "AWS Well-Architected Tool"
    ],
    "answer": [
      2
    ],
    "explanation": "The TCO Calculator estimated how much you could save by moving from on-premises to AWS. It has been retired and replaced by Migration Evaluator.\n\nWhy the others are wrong:\n• Budgets tracks spending you already have.\n• Cost Explorer analyzes AWS spending you already have.\n• The Well-Architected Tool reviews architecture against best practices.",
    "service": "AWS TCO Calculator / Migration Evaluator",
    "source": "T1-Q210"
  },
  {
    "id": 211,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which principles are used to architect applications for reliability on the AWS Cloud?",
    "options": [
      "Design for automated failure recovery",
      "Use multiple Availability Zones",
      "Manage changes via documented processes",
      "Test for moderate demand to ensure reliability",
      "Backup recovery to an on-premises environment"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "The Reliability pillar recommends recovering from failure automatically and spreading workloads across several Availability Zones.\n\nWhy the others are wrong:\n• The Well-Architected Framework prefers automated changes over manual documented processes.\n• Testing should cover peak and failure scenarios, not just moderate demand.\n• Recovering to on-premises is not a core reliability principle.",
    "service": "Reliability pillar",
    "source": "T1-Q211"
  },
  {
    "id": 212,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "What tasks should a customer perform when that customer suspects an AWS account has been compromised?",
    "options": [
      "Rotate passwords and access keys.",
      "Remove MFA tokens.",
      "Move resources to a different AWS Region.",
      "Delete AWS CloudTrail Resources.",
      "Contact AWS Support."
    ],
    "answer": [
      0,
      4
    ],
    "explanation": "If you think an account is compromised, rotate passwords and access keys right away and contact AWS Support for help.\n\nWhy the others are wrong:\n• Removing MFA weakens security.\n• Moving resources to another Region does not fix the compromise.\n• Deleting CloudTrail loses the evidence you need to investigate.",
    "service": "Compromised account response",
    "source": "T1-Q212"
  },
  {
    "id": 213,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is an example of high availability in the AWS Cloud?",
    "options": [
      "Consulting AWS technical support at any time day or night",
      "Ensuring an application remains accessible, even if a resource fails",
      "Making any AWS service available for use by paying on demand",
      "Deploying in any part of the world using AWS Regions"
    ],
    "answer": [
      1
    ],
    "explanation": "High availability means an application stays reachable even when a part of it fails, usually because the design has redundancy.\n\nWhy the others are wrong:\n• 24/7 support is a support feature, not availability.\n• Paying on demand is a pricing model.\n• Deploying worldwide is global reach.",
    "service": "High availability",
    "source": "T1-Q213"
  },
  {
    "id": 214,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS security service protects applications from distributed denial of service attacks with always-on detection and automatic inline mitigations?",
    "options": [
      "Amazon Inspector",
      "AWS Web Application Firewall (AWS WAF)",
      "Elastic Load Balancing (ELB)",
      "AWS Shield"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Shield gives always-on detection and automatic inline mitigation of DDoS attacks. Shield Standard is free, and Shield Advanced adds more protection.\n\nWhy the others are wrong:\n• Inspector scans for vulnerabilities.\n• WAF filters layer 7 requests but is not the dedicated always-on DDoS service.\n• ELB distributes traffic; it is not a DDoS protection service.",
    "service": "AWS Shield",
    "source": "T1-Q214"
  },
  {
    "id": 215,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to monitor the CPU usage of its Amazon EC2 resources. Which AWS service should the company use?",
    "options": [
      "AWS CloudTrail",
      "Amazon CloudWatch",
      "AWS Cost and Usage report",
      "Amazon Simple Notification Service (Amazon SNS)"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudWatch collects metrics such as EC2 CPU utilization and can raise alarms on them.\n\nWhy the others are wrong:\n• CloudTrail logs API calls, not performance metrics.\n• The Cost and Usage Report shows billing data.\n• SNS sends notifications but does not collect metrics.",
    "service": "Amazon CloudWatch",
    "source": "T1-Q215"
  },
  {
    "id": 216,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What is an AWS Identity and Access Management (IAM) role?",
    "options": [
      "A user associated with an AWS resource",
      "A group associated with an AWS resource",
      "An entity that de nes a set of permissions for use with an AWS resource",
      "An authentication credential associated with a multi-factor authentication (MFA) token"
    ],
    "answer": [
      2
    ],
    "explanation": "An IAM role is an identity with permission policies that a trusted entity, such as an AWS service, an application or a user, can take on temporarily. It does not have long-term credentials.\n\nWhy the others are wrong:\n• A role is not a user.\n• A role is not a group.\n• A role is not an MFA credential.",
    "service": "IAM roles",
    "source": "T1-Q216"
  },
  {
    "id": 217,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "What are the advantages of Reserved Instances?",
    "options": [
      "They provide a discount over on-demand pricing.",
      "They provide access to additional instance types.",
      "They provide additional networking capability.",
      "Customers can upgrade instances as new types become available.",
      "Customers can reserve capacity in an Availability Zone."
    ],
    "answer": [
      0,
      4
    ],
    "explanation": "Reserved Instances give a big discount over On-Demand pricing. Zonal RIs also reserve capacity in a specific Availability Zone.\n\nWhy the others are wrong:\n• RIs do not unlock extra instance types.\n• RIs do not add networking features.\n• Standard RIs cannot be changed to new instance families; Convertible RIs can be exchanged, but that is not a general upgrade benefit.",
    "service": "Reserved Instances",
    "source": "T1-Q217"
  },
  {
    "id": 218,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "How do Amazon EC2 Auto Scaling groups help achieve high availability for a web application?",
    "options": [
      "They automatically add more instances across multiple AWS Regions based on global demand of the application.",
      "They automatically add or replace instances across multiple Availability Zones when the application needs it.",
      "They enable the application's static content to reside closer to end users.",
      "They are able to distribute incoming requests across a tier of web server instances."
    ],
    "answer": [
      1
    ],
    "explanation": "Auto Scaling groups can span several Availability Zones and add or replace instances automatically, so the application stays available if an instance or AZ fails.\n\nWhy the others are wrong:\n• An Auto Scaling group works within a single Region.\n• Putting content near users is CloudFront's job.\n• Spreading requests across instances is a load balancer's job.",
    "service": "Amazon EC2 Auto Scaling",
    "source": "T1-Q218"
  },
  {
    "id": 219,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How can one AWS account use Reserved Instances from another AWS account?",
    "options": [
      "By using Amazon EC2 Dedicated Instances",
      "By using AWS Organizations consolidated billing",
      "By using the AWS Cost Explorer tool",
      "By using AWS Budgets"
    ],
    "answer": [
      1
    ],
    "explanation": "With consolidated billing in AWS Organizations, Reserved Instance discounts are shared across all accounts in the organization.\n\nWhy the others are wrong:\n• Dedicated Instances are about hardware isolation.\n• Cost Explorer analyzes costs but does not share RIs.\n• Budgets tracks spending.",
    "service": "AWS Organizations consolidated billing",
    "source": "T1-Q219"
  },
  {
    "id": 220,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A customer runs an On-Demand Amazon Linux EC2 instance for 3 hours, 5 minutes, and 6 seconds. For how much time will the customer be billed?",
    "options": [
      "3 hours, 5 minutes",
      "3 hours, 5 minutes, and 6 seconds",
      "3 hours, 6 minutes",
      "4 hours"
    ],
    "answer": [
      1
    ],
    "explanation": "On-Demand Linux instances are billed per second, with a 60-second minimum, so you pay for exactly 3 hours, 5 minutes and 6 seconds.\n\nWhy the others are wrong:\n• Billing is not rounded down to the minute.\n• Billing is not rounded up to the minute.\n• Hourly rounding only applies to some OS types, such as some commercial Linux distributions, not Amazon Linux.",
    "service": "EC2 per-second billing",
    "source": "T1-Q220"
  },
  {
    "id": 221,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following AWS services provide compute resources?",
    "options": [
      "AWS Lambda",
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS CodeDeploy",
      "Amazon Glacier",
      "AWS Organizations"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "Lambda (serverless functions) and ECS (containers) both provide compute resources.\n\nWhy the others are wrong:\n• CodeDeploy automates deployments.\n• Glacier (now S3 Glacier) is archive storage.\n• Organizations manages accounts.",
    "service": "Compute services",
    "source": "T1-Q221"
  },
  {
    "id": 222,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service enables users to deploy infrastructure as code by automating the process of provisioning resources?",
    "options": [
      "Amazon GameLift",
      "AWS CloudFormation",
      "AWS Data Pipeline",
      "AWS Glue"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudFormation provisions AWS resources from templates, which is infrastructure as code.\n\nWhy the others are wrong:\n• GameLift hosts game servers.\n• Data Pipeline moves data.\n• Glue is an ETL service.",
    "service": "AWS CloudFormation",
    "source": "T1-Q222"
  },
  {
    "id": 223,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services provide a way to extend an on-premises architecture to the AWS Cloud?",
    "options": [
      "Amazon EBS",
      "AWS Direct Connect",
      "Amazon CloudFront",
      "AWS Storage Gateway",
      "Amazon Connect"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Direct Connect gives a private network link from on-premises to AWS, and Storage Gateway connects on-premises storage to AWS storage. Both extend an on-premises setup into the cloud.\n\nWhy the others are wrong:\n• EBS is block storage for EC2 only.\n• CloudFront is a CDN.\n• Amazon Connect is a contact center service.",
    "service": "Hybrid architecture",
    "source": "T1-Q223"
  },
  {
    "id": 224,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which of the following allows users to provision a dedicated network connection from their internal network to AWS?",
    "options": [
      "AWS CloudHSM",
      "AWS Direct Connect",
      "AWS VPN",
      "Amazon Connect"
    ],
    "answer": [
      1
    ],
    "explanation": "Direct Connect sets up a dedicated private network connection from your network to AWS.\n\nWhy the others are wrong:\n• CloudHSM provides hardware security modules.\n• AWS VPN uses encrypted tunnels over the public internet, not a dedicated line.\n• Amazon Connect is a contact center service.",
    "service": "AWS Direct Connect",
    "source": "T1-Q224"
  },
  {
    "id": 225,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which services use AWS edge locations?",
    "options": [
      "Amazon CloudFront",
      "AWS Shield",
      "Amazon EC2",
      "Amazon RDS",
      "Amazon ElastiCache"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "CloudFront delivers content from edge locations, and AWS Shield protects at the edge. Route 53 and Global Accelerator use edge locations too.\n\nWhy the others are wrong:\n• EC2 runs in Regions and AZs, not at edge locations.\n• RDS runs in Regions and AZs.\n• ElastiCache runs in Regions and AZs.",
    "service": "Edge locations",
    "source": "T1-Q225"
  },
  {
    "id": 226,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which service would provide network connectivity in a hybrid architecture that includes the AWS Cloud?",
    "options": [
      "Amazon VPC",
      "AWS Direct Connect",
      "AWS Directory Service",
      "Amazon API Gateway"
    ],
    "answer": [
      1
    ],
    "explanation": "Direct Connect gives private network connectivity between on-premises data centers and AWS, which is the base of a hybrid architecture.\n\nWhy the others are wrong:\n• A VPC is the network inside AWS; on its own it does not connect to on-premises.\n• Directory Service provides managed Active Directory.\n• API Gateway publishes APIs.",
    "service": "AWS Direct Connect",
    "source": "T1-Q226"
  },
  {
    "id": 227,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which tool can be used to compare the costs of running a web application in a traditional hosting environment to running it on AWS?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Cost and Usage report",
      "AWS Total Cost of Ownership (TCO) Calculator"
    ],
    "answer": [
      3
    ],
    "explanation": "The TCO Calculator compared the cost of traditional hosting with AWS. It has since been retired in favor of Migration Evaluator.\n\nWhy the others are wrong:\n• Cost Explorer only shows AWS spending.\n• Budgets tracks AWS spending.\n• The Cost and Usage Report only shows AWS usage.",
    "service": "AWS TCO Calculator / Migration Evaluator",
    "source": "T1-Q227"
  },
  {
    "id": 228,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "What is the value of using third-party software from AWS Marketplace instead of installing third-party software on Amazon EC2?",
    "options": [
      "Users pay for software by the hour or month depending on licensing.",
      "AWS Marketplace enables the user to launch applications with 1-Click.",
      "AWS Marketplace data encryption is managed by a third-party vendor.",
      "AWS Marketplace eliminates the need to upgrade to newer software versions.",
      "Users can deploy third-party software without testing."
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "With AWS Marketplace you can pay for software by the hour or month, often on your AWS bill, and launch preconfigured software in one click.\n\nWhy the others are wrong:\n• Encryption is not managed by the vendor because of Marketplace.\n• You still need to update and upgrade the software.\n• You should always test software before using it.",
    "service": "AWS Marketplace",
    "source": "T1-Q228"
  },
  {
    "id": 229,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is a cloud architectural design principle?",
    "options": [
      "Scale up, not out.",
      "Loosely couple components.",
      "Build monolithic systems.",
      "Use commercial database software."
    ],
    "answer": [
      1
    ],
    "explanation": "Loose coupling is a key cloud design principle: components talk through well-defined interfaces, so one failing does not cascade to the others.\n\nWhy the others are wrong:\n• The cloud prefers scaling out (horizontally), not up.\n• Monolithic systems are the opposite of what is recommended.\n• Commercial database software is not a design principle.",
    "service": "Loose coupling",
    "source": "T1-Q229"
  },
  {
    "id": 230,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the shared responsibility model; which of the following areas are the customer's responsibility?",
    "options": [
      "Firmware upgrades of network infrastructure",
      "Patching of operating systems",
      "Patching of the underlying hypervisor",
      "Physical security of data centers",
      "Configuration of the security group"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Customers patch their guest operating systems and configure their security groups, which is security IN the cloud.\n\nWhy the others are wrong:\n• Firmware for network infrastructure is AWS's job.\n• Patching the hypervisor is AWS's job.\n• Physical data center security is AWS's job.",
    "service": "Shared responsibility model",
    "source": "T1-Q230"
  },
  {
    "id": 231,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which service enables customers to audit and monitor changes in AWS resources?",
    "options": [
      "AWS Trusted Advisor",
      "Amazon GuardDuty",
      "Amazon Inspector",
      "AWS Con g"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Config records resource configurations and their history, so you can audit and evaluate changes over time.\n\nWhy the others are wrong:\n• Trusted Advisor gives best-practice recommendations.\n• GuardDuty detects threats.\n• Inspector scans for vulnerabilities.",
    "service": "AWS Config",
    "source": "T1-Q231"
  },
  {
    "id": 232,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service identifies security groups that allow unrestricted access to a user's AWS resources?",
    "options": [
      "AWS CloudTrail",
      "AWS Trusted Advisor",
      "Amazon CloudWatch",
      "Amazon Inspector"
    ],
    "answer": [
      1
    ],
    "explanation": "Trusted Advisor's security checks flag security groups that allow unrestricted access.\n\nWhy the others are wrong:\n• CloudTrail logs API calls.\n• CloudWatch monitors metrics and logs.\n• Inspector checks workloads for vulnerabilities, not security group rules in general.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q232"
  },
  {
    "id": 233,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "According to the AWS shared responsibility model, who is responsible for configuration management?",
    "options": [
      "It is solely the responsibility of the customer.",
      "It is solely the responsibility of AWS.",
      "It is shared between AWS and the customer.",
      "It is not part of the AWS shared responsibility model."
    ],
    "answer": [
      2
    ],
    "explanation": "AWS lists configuration management as a shared control: AWS configures its infrastructure, and customers configure their own guest OS, databases and applications.\n\nWhy the others are wrong:\n• The customer is not the only one responsible.\n• AWS is not the only one responsible.\n• It is part of the model, listed as a shared control.",
    "service": "Shared controls",
    "source": "T1-Q233"
  },
  {
    "id": 234,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a content delivery network that securely delivers data, video, and applications to users globally with low latency and high speeds?",
    "options": [
      "AWS CloudFormation",
      "AWS Direct Connect",
      "Amazon CloudFront",
      "Amazon Pinpoint"
    ],
    "answer": [
      2
    ],
    "explanation": "CloudFront is AWS's content delivery network for delivering data, video and applications with low latency.\n\nWhy the others are wrong:\n• CloudFormation is infrastructure as code.\n• Direct Connect is a private network link.\n• Pinpoint is a marketing and messaging service.",
    "service": "Amazon CloudFront",
    "source": "T1-Q234"
  },
  {
    "id": 235,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which benefit of the AWS Cloud supports matching the supply of resources with changing workload demands?",
    "options": [
      "Security",
      "Reliability",
      "Elasticity",
      "High availability"
    ],
    "answer": [
      2
    ],
    "explanation": "Elasticity means adding or removing resources automatically to match demand as it changes.\n\nWhy the others are wrong:\n• Security is about protecting data and systems.\n• Reliability is about recovering from failure.\n• High availability is about staying up, not matching capacity to demand.",
    "service": "Elasticity",
    "source": "T1-Q235"
  },
  {
    "id": 236,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A user is running an application on AWS and notices that one or more AWS-owned IP addresses is involved in a distributed denial-of-service (DDoS) attack. Who should the user contact FIRST about this situation?",
    "options": [
      "AWS Premium Support",
      "AWS Technical Account Manager",
      "AWS Solutions Architect",
      "AWS Abuse team"
    ],
    "answer": [
      3
    ],
    "explanation": "Abuse from AWS-owned IP addresses should be reported to the AWS Abuse team (Trust & Safety).\n\nWhy the others are wrong:\n• Premium Support helps with your own account, not reports of abuse.\n• TAMs are not the right contact for abuse reports.\n• Solutions Architects help with design, not abuse.",
    "service": "AWS Trust & Safety (Abuse) team",
    "source": "T1-Q236"
  },
  {
    "id": 237,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following are benefits of hosting infrastructure in the AWS Cloud?",
    "options": [
      "There are no upfront commitments.",
      "AWS manages all security in the cloud.",
      "Users have the ability to provision resources on demand.",
      "Users have access to free and unlimited storage.",
      "Users have control over the physical infrastructure."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "AWS needs no upfront commitment and lets you provision resources on demand.\n\nWhy the others are wrong:\n• Security is shared, so AWS does not manage all of it.\n• Storage costs money and is not unlimited for free.\n• AWS controls the physical infrastructure, not users.",
    "service": "Cloud benefits",
    "source": "T1-Q237"
  },
  {
    "id": 238,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What AWS service would be used to centrally manage AWS access policies across multiple accounts?",
    "options": [
      "AWS Service Catalog",
      "AWS Con g",
      "AWS Trusted Advisor",
      "AWS Organizations"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Organizations uses service control policies (SCPs) to manage permissions centrally across many accounts.\n\nWhy the others are wrong:\n• Service Catalog manages approved product portfolios.\n• Config tracks resource configurations.\n• Trusted Advisor gives recommendations.",
    "service": "AWS Organizations",
    "source": "T1-Q238"
  },
  {
    "id": 239,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What is AWS Trusted Advisor?",
    "options": [
      "It is an AWS staff member who provides recommendations and best practices on how to use AWS.",
      "It is a network of AWS partners who provide recommendations and best practices on how to use AWS.",
      "It is an online tool with a set of automated checks that provides recommendations on cost optimization, performance, and security.",
      "It is another name for AWS Technical Account Managers who provide recommendations on cost optimization, performance, and security."
    ],
    "answer": [
      2
    ],
    "explanation": "Trusted Advisor is an online tool that runs automated checks and gives recommendations on cost optimization, performance, security, fault tolerance and service limits.\n\nWhy the others are wrong:\n• It is not a person.\n• It is not a partner network.\n• It is not another name for TAMs.",
    "service": "AWS Trusted Advisor",
    "source": "T1-Q239"
  },
  {
    "id": 240,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service or feature allows a company to visualize, understand, and manage AWS costs and usage over time?",
    "options": [
      "AWS Budgets",
      "AWS Cost Explorer",
      "AWS Organizations",
      "Consolidated billing"
    ],
    "answer": [
      1
    ],
    "explanation": "Cost Explorer lets you see, understand and manage AWS costs and usage over time with charts and forecasts.\n\nWhy the others are wrong:\n• Budgets sets thresholds and alerts.\n• Organizations manages accounts.\n• Consolidated billing combines bills.",
    "service": "AWS Cost Explorer",
    "source": "T1-Q240"
  },
  {
    "id": 241,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service offers on-demand access to AWS security and compliance reports?",
    "options": [
      "AWS CloudTrail",
      "AWS Artifact",
      "AWS Health",
      "Amazon CloudWatch"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Artifact gives on-demand access to AWS security and compliance reports.\n\nWhy the others are wrong:\n• CloudTrail logs API activity.\n• AWS Health shows events that affect your resources.\n• CloudWatch is for monitoring.",
    "service": "AWS Artifact",
    "source": "T1-Q241"
  },
  {
    "id": 242,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services can host a Microsoft SQL Server database?",
    "options": [
      "Amazon EC2",
      "Amazon Relational Database Service (Amazon RDS)",
      "Amazon Aurora",
      "Amazon Redshift",
      "Amazon S3"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "You can run SQL Server yourself on EC2 or use it as a managed engine in Amazon RDS.\n\nWhy the others are wrong:\n• Aurora is compatible only with MySQL and PostgreSQL.\n• Redshift is a data warehouse.\n• S3 is object storage.",
    "service": "SQL Server on AWS",
    "source": "T2-Q1"
  },
  {
    "id": 243,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which AWS characteristics make AWS cost effective for a workload with dynamic user demand?",
    "options": [
      "High availability",
      "Shared security model",
      "Elasticity",
      "Pay-as-you-go pricing",
      "Reliability"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "Elasticity scales resources with demand, and pay-as-you-go means you pay only for what you use. Together they keep costs low when demand changes.\n\nWhy the others are wrong:\n• High availability improves uptime, not cost.\n• The shared security model is about security.\n• Reliability is about recovering from failure.",
    "service": "Elasticity / pay-as-you-go",
    "source": "T2-Q2"
  },
  {
    "id": 244,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are characteristics of Amazon S3?",
    "options": [
      "A global file system",
      "An object store",
      "A local file store",
      "A network file system",
      "A durable storage system"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "S3 is an object store designed for 11 nines of durability.\n\nWhy the others are wrong:\n• S3 is not a file system.\n• S3 is not local storage.\n• Network file systems are EFS or FSx.",
    "service": "Amazon S3",
    "source": "T2-Q3"
  },
  {
    "id": 245,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which services can be used across hybrid AWS Cloud architectures?",
    "options": [
      "Amazon Route 53",
      "Virtual Private Gateway",
      "Classic Load Balancer",
      "Auto Scaling",
      "Amazon CloudWatch default metrics"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "Route 53 can resolve DNS and route traffic to both AWS and on-premises endpoints, and a virtual private gateway is the AWS end of a VPN to on-premises. This answer is somewhat debated, but it is the most widely accepted.\n\nWhy the others are wrong:\n• The Classic Load Balancer (an older load balancer type) worked with EC2 targets only.\n• Auto Scaling manages EC2 capacity in AWS.\n• Default CloudWatch metrics cover AWS resources; on-premises needs the agent and custom metrics.",
    "service": "Hybrid architecture",
    "source": "T2-Q4"
  },
  {
    "id": 246,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which AWS tools assist with estimating costs?",
    "options": [
      "Detailed billing report",
      "Cost allocation tags",
      "AWS Simple Monthly Calculator",
      "AWS Total Cost of Ownership (TCO) Calculator",
      "Cost Estimator"
    ],
    "answer": [
      1,
      2,
      3
    ],
    "explanation": "The Simple Monthly Calculator (now AWS Pricing Calculator) and TCO Calculator (now Migration Evaluator) estimate costs, and cost allocation tags help you break costs down and attribute them. This answer is debated, because some sources pick the detailed billing report instead of tags.\n\nWhy the others are wrong:\n• The detailed billing report (since replaced by the Cost and Usage Report) shows actual charges, not estimates.\n• \"Cost Estimator\" is not an AWS tool.",
    "service": "Cost estimation tools",
    "source": "T2-Q5"
  },
  {
    "id": 247,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "AWS supports which of the following methods to add security to Identity and Access Management (IAM) users?",
    "options": [
      "Implementing Amazon Rekognition",
      "Using AWS Shield-protected resources",
      "Blocking access with Security Groups",
      "Using Multi-Factor Authentication (MFA)",
      "Enforcing password strength and expiration"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "IAM supports MFA and password policies that set strength and expiration rules for IAM users.\n\nWhy the others are wrong:\n• Rekognition analyzes images.\n• Shield protects against DDoS, not IAM users.\n• Security groups control network traffic to instances, not IAM users.",
    "service": "IAM security",
    "source": "T2-Q6"
  },
  {
    "id": 248,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services should be used for read/write of constantly changing data?",
    "options": [
      "Amazon Glacier",
      "Amazon RDS",
      "AWS Snowball",
      "Amazon Redshift",
      "Amazon EFS"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "RDS and EFS both handle frequent reads and writes of data that changes all the time.\n\nWhy the others are wrong:\n• Glacier (now S3 Glacier) is archive storage for data you rarely access.\n• Snowball moves data offline.\n• Redshift is built for analytics, not constant small writes.",
    "service": "Amazon RDS / Amazon EFS",
    "source": "T2-Q7"
  },
  {
    "id": 249,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are features of Amazon CloudWatch Logs?",
    "options": [
      "Summaries by Amazon Simple Notification Service (Amazon SNS)",
      "Free Amazon Elasticsearch Service analytics",
      "Provided at no charge",
      "Real-time monitoring",
      "Adjustable retention"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "CloudWatch Logs lets you monitor logs in near real time and set how long log groups are kept.\n\nWhy the others are wrong:\n• SNS does not create log summaries.\n• Analytics with Amazon Elasticsearch Service (now OpenSearch Service) are not free.\n• CloudWatch Logs charges for ingestion and storage.",
    "service": "Amazon CloudWatch Logs",
    "source": "T2-Q8"
  },
  {
    "id": 250,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are valid ways for a customer to interact with AWS services?",
    "options": [
      "Command line interface",
      "On-premises",
      "Software Development Kits",
      "Software-as-a-service",
      "Hybrid"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "You can interact with AWS through the Management Console, the CLI, SDKs and APIs.\n\nWhy the others are wrong:\n• On-premises is a deployment model.\n• SaaS is a cloud service model.\n• Hybrid is a deployment model.",
    "service": "AWS access methods",
    "source": "T2-Q9"
  },
  {
    "id": 251,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following AWS services can be used to serve large amounts of online video content with the lowest possible latency?",
    "options": [
      "AWS Storage Gateway",
      "Amazon S3",
      "Amazon Elastic File System (EFS)",
      "Amazon Glacier",
      "Amazom CloudFront"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "S3 stores the video and CloudFront delivers it from edge locations with low latency.\n\nWhy the others are wrong:\n• Storage Gateway connects on-premises storage to AWS.\n• EFS is a shared file system, not made for delivering content worldwide.\n• Glacier is archive storage with slow retrieval.",
    "service": "Amazon S3 / Amazon CloudFront",
    "source": "T2-Q10"
  },
  {
    "id": 252,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following security-related services does AWS offer?",
    "options": [
      "Multi-factor authentication physical tokens",
      "AWS Trusted Advisor security checks",
      "Data encryption",
      "Automated penetration testing",
      "Amazon S3 copyrighted content detection"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "AWS offers Trusted Advisor security checks and encryption features across many services, such as KMS, S3 and EBS encryption.\n\nWhy the others are wrong:\n• AWS used to sell MFA hardware tokens through a third party; this is not a security service. The answer is debated.\n• AWS does not offer automated penetration testing as a service.\n• AWS does not offer copyright detection for S3.",
    "service": "AWS security services",
    "source": "T2-Q11"
  },
  {
    "id": 253,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which of the following are categories of AWS Trusted Advisor?",
    "options": [
      "Fault Tolerance",
      "Instance Usage",
      "Infrastructure",
      "Performance",
      "Storage Capacity"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Trusted Advisor's categories are cost optimization, performance, security, fault tolerance and service limits (Operational Excellence was added later).\n\nWhy the others are wrong:\n• Instance usage is not a category.\n• Infrastructure is not a category.\n• Storage capacity is not a category.",
    "service": "AWS Trusted Advisor",
    "source": "T2-Q12"
  },
  {
    "id": 254,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following services could be used to deploy an application to servers running on-premises?",
    "options": [
      "AWS Elastic Beanstalk",
      "AWS OpsWorks",
      "AWS CodeDeploy",
      "AWS Batch",
      "AWS X-Ray"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "CodeDeploy can deploy to on-premises servers as well as EC2. OpsWorks (Chef/Puppet, now retired) could also manage on-premises servers.\n\nWhy the others are wrong:\n• Elastic Beanstalk deploys only to AWS resources.\n• Batch runs batch jobs on AWS.\n• X-Ray traces requests.",
    "service": "AWS CodeDeploy / AWS OpsWorks",
    "source": "T2-Q13"
  },
  {
    "id": 255,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which design principles for cloud architecture are recommended when re-architecting a large monolithic application?",
    "options": [
      "Use manual monitoring.",
      "Use fixed servers.",
      "Implement loose coupling.",
      "Rely on individual components.",
      "Design for scalability."
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "When breaking up a monolith, separate it into loosely coupled components and design them to scale independently.\n\nWhy the others are wrong:\n• Monitoring should be automated.\n• The cloud prefers disposable resources over fixed servers.\n• Depending on individual components creates single points of failure.",
    "service": "Cloud design principles",
    "source": "T2-Q14"
  },
  {
    "id": 256,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services are de ned as global instead of regional?",
    "options": [
      "Amazon Route 53",
      "Amazon EC2",
      "Amazon S3",
      "Amazon CloudFront",
      "Amazon DynamoDB"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Route 53 and CloudFront are global services. EC2, S3 buckets and DynamoDB tables live in specific Regions.\n\nWhy the others are wrong:\n• EC2 is regional.\n• S3 buckets are created in a Region, even though bucket names are globally unique.\n• DynamoDB tables are regional (global tables replicate them across Regions).",
    "service": "Global services",
    "source": "T2-Q15"
  },
  {
    "id": 257,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "The financial benefits of using AWS are:",
    "options": [
      "reduced Total Cost of Ownership (TCO).",
      "increased capital expenditure (capex).",
      "reduced operational expenditure (opex).",
      "deferred payment plans for startups.",
      "business credit lines for stratups."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "AWS lowers total cost of ownership and cuts operational costs. It also turns capital expenditure into variable spending.\n\nWhy the others are wrong:\n• AWS reduces capex, not increases it.\n• AWS does not offer deferred payment plans.\n• AWS does not offer business credit lines.",
    "service": "Financial benefits",
    "source": "T2-Q16"
  },
  {
    "id": 258,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following can an AWS customer use to launch a new Amazon Relational Database Service (Amazon RDS) cluster?",
    "options": [
      "AWS Concierge",
      "AWS CloudFormation",
      "Amazon Simple Storage Service (Amazon S3)",
      "Amazon EC2 Auto Scaling",
      "AWS Management Console"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "You can launch RDS from the Management Console, or as code with CloudFormation. The CLI and SDKs work too.\n\nWhy the others are wrong:\n• AWS Concierge is a billing support team, not a provisioning tool.\n• S3 is storage.\n• EC2 Auto Scaling scales EC2 instances, not RDS.",
    "service": "Amazon RDS provisioning",
    "source": "T2-Q17"
  },
  {
    "id": 259,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following security measures protect access to an AWS account?",
    "options": [
      "Enable AWS CloudTrail.",
      "Grant least privilege access to IAM users.",
      "Create one IAM user and share with many developers and users.",
      "Enable Amazon CloudFront.",
      "Activate multi-factor authentication (MFA) for privileged users."
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Giving users only the permissions they need (least privilege) and turning on MFA for privileged users protect access to the account.\n\nWhy the others are wrong:\n• CloudTrail records activity but does not stop access.\n• Sharing one IAM user is bad practice.\n• CloudFront is a CDN.",
    "service": "IAM best practices",
    "source": "T2-Q18"
  },
  {
    "id": 260,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which options does AWS make available for customers who want to learn about security in the cloud in an instructor-led setting?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Online Tech Talks",
      "AWS Blog",
      "AWS Forums",
      "AWS Classroom Training"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "AWS Classroom Training is taught by instructors, and AWS Online Tech Talks are presenter-led webinars. The answer is debated because Tech Talks are not classroom training.\n\nWhy the others are wrong:\n• Trusted Advisor is an automated tool.\n• The AWS Blog is self-study reading.\n• AWS Forums (now re:Post) are community Q&A.",
    "service": "AWS Training",
    "source": "T2-Q19"
  },
  {
    "id": 261,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following features can be configured through the Amazon Virtual Private Cloud (Amazon VPC) Dashboard?",
    "options": [
      "Amazon CloudFront distributions",
      "Amazon Route 53",
      "Security Groups",
      "Subnets",
      "Elastic Load Balancing"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "Security groups and subnets can be configured from the VPC console, along with route tables, network ACLs and gateways.\n\nWhy the others are wrong:\n• CloudFront has its own console.\n• Route 53 has its own console.\n• Load balancers are managed in the EC2 console.",
    "service": "Amazon VPC",
    "source": "T2-Q20"
  },
  {
    "id": 262,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which AWS services can be used to gather information about AWS account activity?",
    "options": [
      "Amazon CloudFront",
      "AWS Cloud9",
      "AWS CloudTrail",
      "AWS CloudHSM",
      "Amazon CloudWatch"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "CloudTrail records API activity in the account, and CloudWatch collects metrics, logs and events about resources.\n\nWhy the others are wrong:\n• CloudFront is a CDN.\n• Cloud9 is a cloud IDE (since closed to new customers).\n• CloudHSM provides hardware key storage.",
    "service": "AWS CloudTrail / Amazon CloudWatch",
    "source": "T2-Q21"
  },
  {
    "id": 263,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following common IT tasks can AWS cover to free up company IT resources?",
    "options": [
      "Patching databases software",
      "Testing application releases",
      "Backing up databases",
      "Creating database schema",
      "Running penetration tests"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Managed services like RDS handle database software patching and automated backups for you.\n\nWhy the others are wrong:\n• Testing application releases is still the customer's job.\n• The customer designs the database schema.\n• Penetration testing of customer workloads is the customer's job.",
    "service": "Managed services",
    "source": "T2-Q22"
  },
  {
    "id": 264,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "What can AWS edge locations be used for?",
    "options": [
      "Hosting applications",
      "Delivering content closer to users",
      "Running NoSQL database caching services",
      "Reducing traffic on the server by caching responses",
      "Sending noti cation messages to end users"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Edge locations cache content close to users, which lowers latency and reduces load on the origin server.\n\nWhy the others are wrong:\n• Applications are hosted in Regions, not edge locations.\n• NoSQL caching (ElastiCache, DAX) runs in Regions.\n• Notifications are sent by SNS, which is regional.",
    "service": "Edge locations",
    "source": "T2-Q23"
  },
  {
    "id": 265,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Access keys in AWS Identity and Access Management (IAM) are used to:",
    "options": [
      "log in to the AWS Management Console.",
      "make programmatic calls to AWS from AWS APIs.",
      "log in to Amazon EC2 instances.",
      "authenticate to AWS CodeCommit repositories."
    ],
    "answer": [
      1
    ],
    "explanation": "Access keys (access key ID plus secret access key) sign programmatic requests to AWS through the CLI, SDKs and APIs.\n\nWhy the others are wrong:\n• You log in to the console with a password.\n• You connect to EC2 with key pairs, SSH or Session Manager.\n• CodeCommit uses Git credentials or SSH keys. The credential helper can use access keys, but that is not their main purpose.",
    "service": "IAM access keys",
    "source": "T2-Q24"
  },
  {
    "id": 266,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "What are the benefits of using the AWS Cloud for companies with customers in many countries around the world?",
    "options": [
      "Companies can deploy applications in multiple AWS Regions to reduce latency.",
      "Amazon Translate automatically translates third-party website interfaces into multiple languages.",
      "Amazon CloudFront has multiple edge locations around the world to reduce latency.",
      "Amazon Comprehend allows users to build applications that can respond to user requests in many languages.",
      "Elastic Load Balancing can distribute application web traffic to multiple AWS Regions around the world, which reduces latency."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "You can deploy in several Regions near your users, and CloudFront edge locations around the world cache content closer to them. Both reduce latency.\n\nWhy the others are wrong:\n• Translate translates text but does not automatically translate third-party sites.\n• Comprehend analyzes text for meaning; it is not a multi-language response engine.\n• ELB works within a single Region.",
    "service": "Global infrastructure",
    "source": "T2-Q25"
  },
  {
    "id": 267,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service handles the deployment details of capacity provisioning, load balancing, Auto Scaling, and application health monitoring?",
    "options": [
      "AWS Con g",
      "AWS Elastic Beanstalk",
      "Amazon Route 53",
      "Amazon CloudFront"
    ],
    "answer": [
      1
    ],
    "explanation": "Elastic Beanstalk takes care of capacity provisioning, load balancing, Auto Scaling and health monitoring when you deploy an application.\n\nWhy the others are wrong:\n• Config tracks configuration.\n• Route 53 is DNS.\n• CloudFront is a CDN.",
    "service": "AWS Elastic Beanstalk",
    "source": "T2-Q26"
  },
  {
    "id": 268,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service provides inbound and outbound network ACLs to harden external connectivity to Amazon EC2?",
    "options": [
      "AWS IAM",
      "Amazon Connect",
      "Amazon VPC",
      "Amazon API Gateway"
    ],
    "answer": [
      2
    ],
    "explanation": "Network ACLs are a VPC feature with inbound and outbound rules at the subnet level.\n\nWhy the others are wrong:\n• IAM controls access to the AWS API, not network traffic.\n• Connect is a contact center service.\n• API Gateway manages APIs.",
    "service": "Amazon VPC network ACLs",
    "source": "T2-Q27"
  },
  {
    "id": 269,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "When a company provisions web servers in multiple AWS Regions, what is being increased?",
    "options": [
      "Coupling",
      "Availability",
      "Security",
      "Durability"
    ],
    "answer": [
      1
    ],
    "explanation": "Running servers in several Regions keeps the application up if one Region has problems, which increases availability.\n\nWhy the others are wrong:\n• The goal is loose coupling; adding Regions does not increase coupling.\n• Adding Regions does not make it more secure by itself.\n• Durability is about data not being lost, not about servers being reachable.",
    "service": "High availability",
    "source": "T2-Q28"
  },
  {
    "id": 270,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "The pay-as-you-go pricing model for AWS services:",
    "options": [
      "reduces capital expenditures.",
      "requires payment up front for AWS services.",
      "is relevant only for Amazon EC2, Amazon S3, and Amazon RDS.",
      "reduces operational expenditures."
    ],
    "answer": [
      0
    ],
    "explanation": "Paying as you go replaces upfront hardware purchases (capex) with variable operating costs.\n\nWhy the others are wrong:\n• Nothing is paid upfront.\n• It applies to almost all AWS services.\n• It moves spending into opex rather than reducing opex.",
    "service": "Pay-as-you-go",
    "source": "T2-Q29"
  },
  {
    "id": 271,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the AWS shared responsibility model, AWS is responsible for which security-related task?",
    "options": [
      "Lifecycle management of IAM credentials",
      "Physical security of global infrastructure",
      "Encryption of Amazon EBS volumes",
      "Firewall configuration"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS is responsible for the physical security of its global infrastructure: data centers, hardware and networking.\n\nWhy the others are wrong:\n• Managing IAM credentials is the customer's job.\n• Turning on EBS encryption is the customer's choice and job.\n• Configuring firewalls such as security groups and NACLs is the customer's job.",
    "service": "Shared responsibility model",
    "source": "T2-Q30"
  },
  {
    "id": 272,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service enables users to consolidate billing across multiple accounts?",
    "options": [
      "Amazon QuickSight",
      "AWS Organizations",
      "AWS Budgets",
      "Amazon Forecast"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Organizations includes consolidated billing, which combines charges from multiple accounts into one bill.\n\nWhy the others are wrong:\n• QuickSight is for business intelligence dashboards.\n• Budgets tracks spending.\n• Forecast does time-series forecasting.",
    "service": "AWS Organizations",
    "source": "T2-Q31"
  },
  {
    "id": 273,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the AWS shared responsibility model, which of the following is an example of security in the AWS Cloud?",
    "options": [
      "Managing edge locations",
      "Physical security",
      "Firewall configuration",
      "Global infrastructure"
    ],
    "answer": [
      2
    ],
    "explanation": "Security IN the cloud is the customer's job, and configuring firewalls (security groups, NACLs) is one example.\n\nWhy the others are wrong:\n• AWS manages edge locations.\n• AWS handles physical security.\n• AWS manages global infrastructure.",
    "service": "Shared responsibility model",
    "source": "T2-Q32"
  },
  {
    "id": 274,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How can an AWS user with an AWS Basic Support plan obtain technical assistance from AWS?",
    "options": [
      "AWS Senior Support Engineers",
      "AWS Technical Account Managers",
      "AWS Trusted Advisor",
      "AWS Discussion Forums"
    ],
    "answer": [
      3
    ],
    "explanation": "Basic Support includes no technical support cases, so for technical questions Basic users rely on community resources such as the AWS Discussion Forums (today AWS re:Post). Basic does also include a limited set of Trusted Advisor checks, but the intended answer for getting technical help is the community forums.\n\nWhy the others are wrong:\n• Support engineers are only reachable through paid plans (Developer and above).\n• Technical Account Managers come with Enterprise Support.\n• Trusted Advisor gives automated best-practice checks, not technical help from people.",
    "service": "AWS Support plans",
    "source": "T2-Q33"
  },
  {
    "id": 275,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following are pillars of the AWS Well-Architected Framework?",
    "options": [
      "Multiple Availability Zones",
      "Performance e ciency",
      "Security",
      "Encryption usage",
      "High availability"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Performance efficiency and security are two of the six pillars of the Well-Architected Framework. The others are operational excellence, reliability, cost optimization and sustainability.\n\nWhy the others are wrong:\n• Multiple Availability Zones is a design technique, not a pillar.\n• Encryption is a practice inside the security pillar.\n• High availability is part of the reliability pillar, not a pillar on its own.",
    "service": "AWS Well-Architected Framework",
    "source": "T2-Q34"
  },
  {
    "id": 276,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "After selecting an Amazon EC2 Dedicated Host reservation, which pricing option would provide the largest discount?",
    "options": [
      "No upfront payment",
      "Hourly on-demand payment",
      "Partial upfront payment",
      "All upfront payment"
    ],
    "answer": [
      3
    ],
    "explanation": "For reservations, paying everything upfront always gives the biggest discount. Dedicated Host reservations come with No Upfront, Partial Upfront and All Upfront options, and All Upfront is the cheapest overall.\n\nWhy the others are wrong:\n• No Upfront gives the smallest reservation discount.\n• Hourly On-Demand is not a reservation and has no discount.\n• Partial Upfront saves more than No Upfront but less than All Upfront.",
    "service": "EC2 Dedicated Hosts reservations",
    "source": "T2-Q35"
  },
  {
    "id": 277,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is an advantage of deploying an application across multiple Availability Zones?",
    "options": [
      "There is a lower risk of service failure if a natural disaster causes a service disruption in a given AWS Region.",
      "The application will have higher availability because it can withstand a service disruption in one Availability Zone.",
      "There will be better coverage as Availability Zones are geographically distant and can serve a wider area.",
      "There will be decreased application latency that will improve the user experience."
    ],
    "answer": [
      1
    ],
    "explanation": "Availability Zones are separate locations inside a Region with their own power and networking. An application running in several AZs can keep working if one AZ has an outage, so it is more highly available.\n\nWhy the others are wrong:\n• A disaster that affects a whole Region needs a multi-Region design. Multi-AZ alone does not cover it.\n• AZs in a Region are close together, so they do not cover a wider geographic area.\n• Spreading across AZs is about resilience, not lower latency for users.",
    "service": "Availability Zones",
    "source": "T2-Q36"
  },
  {
    "id": 278,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A Cloud Practitioner is asked how to estimate the cost of using a new application on AWS. What is the MOST appropriate response?",
    "options": [
      "Inform the user that AWS pricing allows for on-demand pricing.",
      "Direct the user to the AWS Simple Monthly Calculator for an estimate.",
      "Use Amazon QuickSight to analyze current spending on-premises.",
      "Use Amazon AppStream 2.0 for real-time pricing analytics."
    ],
    "answer": [
      1
    ],
    "explanation": "A calculator is the right tool to estimate the cost of a new workload. The Simple Monthly Calculator has since been replaced by the AWS Pricing Calculator.\n\nWhy the others are wrong:\n• Knowing that on-demand pricing exists does not give a cost estimate.\n• QuickSight is a BI tool. It does not estimate AWS costs.\n• AppStream 2.0 streams desktop applications. It has nothing to do with pricing.",
    "service": "AWS Pricing Calculator",
    "source": "T2-Q37"
  },
  {
    "id": 279,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "A company wants to migrate its applications to a VPC on AWS. These applications will need to access on-premises resources. What combination of actions will enable the company to accomplish this goal?",
    "options": [
      "Use the AWS Service Catalog to identify a list of on-premises resources that can be migrated.",
      "Build a VPN connection between an on-premises device and a virtual private gateway in the new VPC.",
      "Use Amazon Athena to query data from the on-premises database servers.",
      "Connect the company's on-premises data center to AWS using AWS Direct Connect.",
      "Leverage Amazon CloudFront to restrict access to static web content provided through the company's on-premises web servers."
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "A VPC can reach on-premises resources through a Site-to-Site VPN that ends on a virtual private gateway, or through a dedicated AWS Direct Connect link. Either one gives private hybrid connectivity.\n\nWhy the others are wrong:\n• Service Catalog manages approved IT products. It does not discover on-premises resources.\n• Athena queries data in S3. It does not create network connectivity.\n• CloudFront is a CDN. It does not connect a VPC to an on-premises network.",
    "service": "AWS Site-to-Site VPN / AWS Direct Connect",
    "source": "T2-Q38"
  },
  {
    "id": 280,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A web application running on AWS has been spammed with malicious requests from a recurring set of IP addresses. Which AWS service can help secure the application and block the malicious traffic?",
    "options": [
      "AWS IAM",
      "Amazon GuardDuty",
      "Amazon Simple Notification Service (Amazon SNS)",
      "AWS WAF"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS WAF is a web application firewall. You can create rules, such as IP set match rules or rate-based rules, to block requests from known malicious IP addresses before they reach the application.\n\nWhy the others are wrong:\n• IAM controls who can use AWS APIs. It does not filter web traffic.\n• GuardDuty detects threats but does not block requests by itself.\n• SNS sends notifications. It does not filter traffic.",
    "service": "AWS WAF",
    "source": "T2-Q39"
  },
  {
    "id": 281,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Treating infrastructure as code in the AWS Cloud allows users to:",
    "options": [
      "automate migration of on-premises hardware to AWS data centers.",
      "let a third party automate an audit of the AWS infrastructure.",
      "turn over application code to AWS so it can run on the AWS infrastructure.",
      "automate the infrastructure provisioning process."
    ],
    "answer": [
      3
    ],
    "explanation": "Infrastructure as code means describing infrastructure in templates or code, so it can be provisioned and updated automatically and repeatably, with version control.\n\nWhy the others are wrong:\n• IaC does not move physical hardware.\n• Audits are not the purpose of IaC.\n• IaC is about defining infrastructure, not handing your application code over to AWS.",
    "service": "Infrastructure as code (AWS CloudFormation)",
    "source": "T2-Q40"
  },
  {
    "id": 282,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company requires a dedicated network connection between its on-premises servers and the AWS Cloud. Which AWS service should be used?",
    "options": [
      "AWS VPN",
      "AWS Direct Connect",
      "Amazon API Gateway",
      "Amazon Connect"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Direct Connect gives a dedicated private network connection from on-premises to AWS that does not go over the public internet.\n\nWhy the others are wrong:\n• AWS VPN uses encrypted tunnels over the public internet, so it is not a dedicated line.\n• API Gateway is for creating and managing APIs.\n• Amazon Connect is a cloud contact center service.",
    "service": "AWS Direct Connect",
    "source": "T2-Q41"
  },
  {
    "id": 283,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service can be used to query stored datasets directly from Amazon S3 using standard SQL?",
    "options": [
      "AWS Glue",
      "AWS Data Pipeline",
      "Amazon CloudSearch",
      "Amazon Athena"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Athena is a serverless query service. It runs standard SQL directly against data stored in Amazon S3.\n\nWhy the others are wrong:\n• AWS Glue is an ETL and data catalog service (Athena often uses its catalog).\n• Data Pipeline moves and transforms data and is now in maintenance mode.\n• CloudSearch is a managed search service. It does not run SQL on S3.",
    "service": "Amazon Athena",
    "source": "T2-Q42"
  },
  {
    "id": 284,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "AWS CloudFormation is designed to help the user:",
    "options": [
      "model and provision resources.",
      "update application code.",
      "set up data lakes.",
      "create reports for billing."
    ],
    "answer": [
      0
    ],
    "explanation": "CloudFormation lets you model AWS resources in templates and provision them as stacks in a consistent, repeatable way.\n\nWhy the others are wrong:\n• CloudFormation does not update application code. Tools such as CodeDeploy do that.\n• Data lakes are set up with services such as AWS Lake Formation.\n• Billing reports come from Billing tools such as Cost Explorer or the Cost and Usage Report.",
    "service": "AWS CloudFormation",
    "source": "T2-Q43"
  },
  {
    "id": 285,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A Cloud Practitioner must determine if any security groups in an AWS account have been provisioned to allow unrestricted access for specific ports. What is the SIMPLEST way to do this?",
    "options": [
      "Review the inbound rules for each security group in the Amazon EC2 management console to check for port 0.0.0.0/0.",
      "Run AWS Trusted Advisor and review the findings.",
      "Open the AWS IAM console and check the inbound rule filters for open access.",
      "In AWS Con g, create a custom rule that invokes an AWS Lambda function to review rules for inbound access."
    ],
    "answer": [
      1
    ],
    "explanation": "Trusted Advisor has a security check that flags security groups allowing unrestricted access (0.0.0.0/0) to specific ports. Running it and reading the findings is the simplest approach.\n\nWhy the others are wrong:\n• Checking every security group by hand is slow and easy to get wrong. Also, 0.0.0.0/0 is a CIDR range, not a port.\n• Security group rules are not in the IAM console.\n• A custom AWS Config rule with Lambda would work but takes much more effort.",
    "service": "AWS Trusted Advisor",
    "source": "T2-Q44"
  },
  {
    "id": 286,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "What are the benefits of developing and running a new application in the AWS Cloud compared to on-premises?",
    "options": [
      "AWS automatically distributes the data globally for higher durability.",
      "AWS will take care of operating the application.",
      "AWS makes it easy to architect for high availability.",
      "AWS can easily accommodate application demand changes.",
      "AWS takes care application security patching."
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "AWS gives you multiple Availability Zones and managed services, which make highly available designs easy to build. Elastic capacity lets you scale up or down as demand changes.\n\nWhy the others are wrong:\n• AWS does not automatically copy your data to other Regions. You choose where data is stored.\n• Operating the application stays the customer's job.\n• Patching your application is the customer's responsibility.",
    "service": "Cloud benefits",
    "source": "T2-Q45"
  },
  {
    "id": 287,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A user needs an automated security assessment report that will identify unintended network access to Amazon EC2 instances and vulnerabilities on those instances. Which AWS service will provide this assessment report?",
    "options": [
      "EC2 security groups",
      "AWS Con g",
      "Amazon Macie",
      "Amazon Inspector"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Inspector runs automated security assessments of EC2 instances. It reports network reachability issues (unintended network access) and software vulnerabilities.\n\nWhy the others are wrong:\n• Security groups control traffic but do not produce assessment reports.\n• AWS Config tracks configuration and compliance, not vulnerabilities.\n• Macie finds sensitive data in S3.",
    "service": "Amazon Inspector",
    "source": "T2-Q46"
  },
  {
    "id": 288,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How can a company isolate the costs of production and non-production workloads on AWS?",
    "options": [
      "Create Identity and Access Management (IAM) roles for production and non-production workloads.",
      "Use different accounts for production and non-production expenses.",
      "Use Amazon EC2 for non-production workloads and other services for production workloads.",
      "Use Amazon CloudWatch to monitor the use of services."
    ],
    "answer": [
      1
    ],
    "explanation": "Running production and non-production in separate AWS accounts (for example under AWS Organizations with consolidated billing) separates their costs cleanly. Cost allocation tags are another common option.\n\nWhy the others are wrong:\n• IAM roles control permissions, not cost reporting.\n• Picking services by environment is not a way to isolate costs.\n• CloudWatch monitors resources and metrics, not cost separation.",
    "service": "AWS Organizations / multi-account strategy",
    "source": "T2-Q47"
  },
  {
    "id": 289,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Where can users find a catalog of AWS-recognized providers of third-party security solutions?",
    "options": [
      "AWS Service Catalog",
      "AWS Marketplace",
      "AWS Quick Start",
      "AWS CodeDeploy"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Marketplace is a curated catalog of third-party software, including security products from AWS-recognized vendors, that you can buy and deploy on AWS.\n\nWhy the others are wrong:\n• Service Catalog holds an organization's own approved products.\n• Quick Starts are reference deployments, not a vendor catalog.\n• CodeDeploy automates application deployments.",
    "service": "AWS Marketplace",
    "source": "T2-Q48"
  },
  {
    "id": 290,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A Cloud Practitioner needs to store data for 7 years to meet regulatory requirements. Which AWS service will meet this requirement at the LOWEST cost?",
    "options": [
      "Amazon S3",
      "AWS Snowball",
      "Amazon Redshift",
      "Amazon S3 Glacier"
    ],
    "answer": [
      3
    ],
    "explanation": "S3 Glacier storage classes (especially Glacier Deep Archive) are the cheapest choice for long-term archives that are rarely accessed, such as 7-year regulatory retention.\n\nWhy the others are wrong:\n• S3 Standard costs much more for data that is almost never read.\n• Snowball is for transferring data, not long-term storage.\n• Redshift is a data warehouse and an expensive place to archive data.",
    "service": "Amazon S3 Glacier",
    "source": "T2-Q49"
  },
  {
    "id": 291,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "What are the immediate benefits of using the AWS Cloud?",
    "options": [
      "Increased IT staff.",
      "Capital expenses are replaced with variable expenses.",
      "User control of infrastructure.",
      "Increased agility.",
      "AWS holds responsibility for security in the cloud."
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "With the cloud you trade upfront capital expense for pay-as-you-go variable expense. You also gain agility, because resources are available in minutes.\n\nWhy the others are wrong:\n• Moving to the cloud usually reduces the need for IT staff.\n• Customers do not control the physical infrastructure.\n• AWS is responsible for security OF the cloud. Security IN the cloud belongs to the customer.",
    "service": "Cloud benefits",
    "source": "T2-Q50"
  },
  {
    "id": 292,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which security service automatically recognizes and classifies sensitive data or intellectual property on AWS?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Macie",
      "Amazon Inspector",
      "AWS Shield"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Macie uses machine learning and pattern matching to discover and classify sensitive data, such as PII, in Amazon S3.\n\nWhy the others are wrong:\n• GuardDuty detects threats from logs and network activity.\n• Inspector scans workloads for vulnerabilities.\n• Shield protects against DDoS attacks.",
    "service": "Amazon Macie",
    "source": "T2-Q51"
  },
  {
    "id": 293,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is the purpose of AWS Storage Gateway?",
    "options": [
      "It ensures on-premises data storage is 99.999999999% durable.",
      "It transports petabytes of data to and from AWS.",
      "It connects to multiple Amazon EC2 instances.",
      "It connects on-premises data storage to the AWS Cloud."
    ],
    "answer": [
      3
    ],
    "explanation": "Storage Gateway is a hybrid storage service. It connects on-premises applications to cloud storage in AWS using file, volume or tape interfaces.\n\nWhy the others are wrong:\n• Eleven nines of durability is a feature of S3, not a guarantee for on-premises storage.\n• Moving petabytes of data is what the Snow Family does.\n• Storage Gateway is not used to connect EC2 instances to each other.",
    "service": "AWS Storage Gateway",
    "source": "T2-Q52"
  },
  {
    "id": 294,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What should users do if they want to install an application in geographically isolated locations?",
    "options": [
      "Install the application using multiple internet gateways.",
      "Deploy the application to an Amazon VPC.",
      "Deploy the application to multiple AWS Regions.",
      "Configure the application using multiple NAT gateways."
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Regions are geographically separate areas. Deploying to several Regions puts the application in geographically isolated locations.\n\nWhy the others are wrong:\n• Internet gateways give a VPC internet access. They do not provide geographic isolation.\n• A single VPC exists in only one Region.\n• NAT gateways handle outbound traffic. They do not provide geographic isolation.",
    "service": "AWS Regions",
    "source": "T2-Q53"
  },
  {
    "id": 295,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A system in the AWS Cloud is designed to withstand the failure of one or more components. What is this an example of?",
    "options": [
      "Elasticity",
      "High Availability",
      "Scalability",
      "Agility"
    ],
    "answer": [
      1
    ],
    "explanation": "A system that keeps working when one or more components fail is described as highly available (strictly speaking, fault tolerant). Of the options given, High Availability is the best match.\n\nWhy the others are wrong:\n• Elasticity means scaling resources up and down with demand.\n• Scalability means handling more load.\n• Agility means being able to move and experiment quickly.",
    "service": "High availability / fault tolerance",
    "source": "T2-Q54"
  },
  {
    "id": 296,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A Cloud Practitioner needs a consistent and dedicated connection between AWS resources and an on-premises system. Which AWS service can fulfill this requirement?",
    "options": [
      "AWS Direct Connect",
      "AWS VPN",
      "Amazon Connect",
      "AWS Data Pipeline"
    ],
    "answer": [
      0
    ],
    "explanation": "Direct Connect gives a dedicated private link with consistent network performance between on-premises and AWS.\n\nWhy the others are wrong:\n• VPN goes over the internet, so its performance is not consistent or dedicated.\n• Amazon Connect is a contact center service.\n• Data Pipeline moves data between services. It is not a network connection.",
    "service": "AWS Direct Connect",
    "source": "T2-Q55"
  },
  {
    "id": 297,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Within the AWS shared responsibility model, who is responsible for security and compliance?",
    "options": [
      "The customer is responsible.",
      "AWS is responsible.",
      "AWS and the customer share responsibility.",
      "AWS shares responsibility with the relevant governing body."
    ],
    "answer": [
      2
    ],
    "explanation": "Under the shared responsibility model, AWS secures the cloud itself (hardware, facilities, global infrastructure). Customers secure what they put in the cloud (data, identities, configurations).\n\nWhy the others are wrong:\n• The customer is not responsible for everything.\n• AWS is not responsible for everything.\n• Governing bodies are not part of the model.",
    "service": "AWS shared responsibility model",
    "source": "T2-Q56"
  },
  {
    "id": 298,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "To use the AWS CLI, users are required to generate:",
    "options": [
      "a password policy.",
      "an access/secret key.",
      "a managed policy.",
      "an API key."
    ],
    "answer": [
      1
    ],
    "explanation": "The AWS CLI signs its requests with an access key ID and secret access key, or with temporary credentials, for example from IAM Identity Center.\n\nWhy the others are wrong:\n• A password policy is for console passwords.\n• A managed policy grants permissions. It is not a credential.\n• AWS API calls are not authenticated with an \"API key\" (that is an API Gateway concept).",
    "service": "IAM access keys",
    "source": "T2-Q57"
  },
  {
    "id": 299,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service is used to provide encryption for Amazon EBS?",
    "options": [
      "AWS Certificate Manager",
      "AWS Systems Manager",
      "AWS KMS",
      "AWS Con g"
    ],
    "answer": [
      2
    ],
    "explanation": "EBS encryption uses keys managed in AWS Key Management Service (KMS), either the AWS managed key or a customer managed key.\n\nWhy the others are wrong:\n• ACM manages SSL/TLS certificates.\n• Systems Manager is for operations management.\n• AWS Config tracks resource configuration.",
    "service": "AWS KMS",
    "source": "T2-Q58"
  },
  {
    "id": 300,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "How does AWS charge for AWS Lambda usage once the free tier has been exceeded?",
    "options": [
      "By the time it takes for the Lambda function to execute.",
      "By the number of versions of a specific Lambda function.",
      "By the number of requests made for a given Lambda function.",
      "By the programming language that is used for the Lambda function.",
      "By the total number of Lambda functions in an AWS account."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Lambda charges for the number of requests and for compute duration, measured in GB-seconds based on execution time and memory.\n\nWhy the others are wrong:\n• Function versions cost nothing.\n• The programming language does not change the price.\n• How many functions you have does not change the price.",
    "service": "AWS Lambda pricing",
    "source": "T2-Q59"
  },
  {
    "id": 301,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following describes the relationships among AWS Regions, Availability Zones, and edge locations?",
    "options": [
      "There are more AWS Regions than Availability Zones.",
      "There are more edge locations than AWS Regions.",
      "An edge location is an Availability Zone.",
      "There are more AWS Regions than edge locations.",
      "There are more Availability Zones than AWS Regions."
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Every Region has several Availability Zones, so there are more AZs than Regions. There are hundreds of edge locations, many more than there are Regions.\n\nWhy the others are wrong:\n• Each Region has at least 3 AZs, so there are more AZs than Regions, not fewer.\n• Edge locations are CloudFront/Route 53 points of presence, not AZs.\n• There are many more edge locations than Regions.",
    "service": "AWS global infrastructure",
    "source": "T2-Q60"
  },
  {
    "id": 302,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What does AWS Shield Standard provide?",
    "options": [
      "WAF rules",
      "DDoS protection",
      "Identity and Access Management (IAM) permissions and access to resources",
      "Data encryption"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Shield Standard gives automatic protection against common network and transport layer DDoS attacks at no extra cost.\n\nWhy the others are wrong:\n• WAF rules come from AWS WAF.\n• IAM handles permissions.\n• Encryption comes from services such as KMS.",
    "service": "AWS Shield Standard",
    "source": "T2-Q61"
  },
  {
    "id": 303,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company wants to build its new application workloads in the AWS Cloud instead of using on-premises resources. What expense can be reduced using the AWS Cloud?",
    "options": [
      "The cost of writing custom-built Java or Node .js code",
      "Penetration testing for security",
      "hardware required to support new applications",
      "Writing specific test cases for third-party applications."
    ],
    "answer": [
      2
    ],
    "explanation": "In the cloud you do not buy and maintain physical hardware for new applications. You pay for the capacity you use.\n\nWhy the others are wrong:\n• You still have to write your own code.\n• Penetration testing is still the customer's job.\n• Writing test cases is still needed.",
    "service": "Capital expense reduction",
    "source": "T2-Q62"
  },
  {
    "id": 304,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "What does AWS Marketplace allow users to do?",
    "options": [
      "Sell unused Amazon EC2 Spot Instances.",
      "Sell solutions to other AWS users.",
      "Buy third-party software that runs on AWS.",
      "Purchase AWS security and compliance documents.",
      "Order AWS Snowball."
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "AWS Marketplace lets vendors sell their solutions to AWS customers, and lets customers find and buy third-party software that runs on AWS.\n\nWhy the others are wrong:\n• Spot Instances cannot be resold. Only Reserved Instances can be sold, in the RI Marketplace.\n• Compliance documents come free from AWS Artifact.\n• Snowball devices are ordered from the AWS console.",
    "service": "AWS Marketplace",
    "source": "T2-Q63"
  },
  {
    "id": 305,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What does it mean if a user deploys a hybrid cloud architecture on AWS?",
    "options": [
      "All resources run using on-premises infrastructure.",
      "Some resources run on-premises and some run in a colocation center.",
      "All resources run in the AWS Cloud.",
      "Some resources run on-premises and some run in the AWS Cloud."
    ],
    "answer": [
      3
    ],
    "explanation": "A hybrid architecture links on-premises infrastructure to the cloud, so some resources run on-premises and some run in AWS.\n\nWhy the others are wrong:\n• Running everything on-premises is not cloud at all.\n• On-premises plus a colocation center involves no cloud.\n• Running everything in AWS is a cloud-native deployment.",
    "service": "Hybrid cloud",
    "source": "T2-Q64"
  },
  {
    "id": 306,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service allows users to identify the changes made to a resource over time?",
    "options": [
      "Amazon Inspector",
      "AWS Con g",
      "AWS Service Catalog",
      "AWS IAM"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Config records configuration changes to resources over time. You can view configuration history and check it against rules.\n\nWhy the others are wrong:\n• Inspector scans for vulnerabilities.\n• Service Catalog manages approved products.\n• IAM manages access.",
    "service": "AWS Config",
    "source": "T2-Q65"
  },
  {
    "id": 307,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How can a company reduce its Total Cost of Ownership (TCO) using AWS?",
    "options": [
      "By minimizing large capital expenditures",
      "By having no responsibility for third-party license costs",
      "By having no operational expenditures",
      "By having AWS manage applications"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS lowers TCO by removing large upfront capital spending on data centers and hardware and replacing it with pay-as-you-go pricing.\n\nWhy the others are wrong:\n• Third-party license costs can still apply.\n• Operational spending does not go away. It is often lower, but it still exists.\n• AWS does not manage customer applications by default.",
    "service": "Total Cost of Ownership",
    "source": "T2-Q66"
  },
  {
    "id": 308,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which activity is a customer responsibility in the AWS Cloud according to the AWS shared responsibility model?",
    "options": [
      "Ensuring network connectivity from AWS to the internet",
      "Patching and fixing aws within the AWS Cloud infrastructure",
      "Ensuring the physical security of cloud data centers",
      "Ensuring Amazon EBS volumes are backed up"
    ],
    "answer": [
      3
    ],
    "explanation": "Customers are responsible for their data, including backups of EBS volumes, for example with snapshots or AWS Backup.\n\nWhy the others are wrong:\n• AWS is responsible for its network connectivity.\n• AWS patches and fixes its own infrastructure.\n• AWS is responsible for physical data center security.",
    "service": "AWS shared responsibility model",
    "source": "T2-Q67"
  },
  {
    "id": 309,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "What are the advantages of the AWS Cloud?",
    "options": [
      "Fixed rate monthly cost",
      "No need to guess capacity requirements",
      "Increased speed to market",
      "Increased upfront capital expenditure",
      "Physical access to cloud data centers"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Elastic capacity means you do not need to guess capacity in advance. Fast provisioning gets products to market sooner.\n\nWhy the others are wrong:\n• AWS costs change with usage. They are not a fixed monthly rate.\n• The cloud lowers upfront capital spending, it does not raise it.\n• Customers cannot physically access AWS data centers.",
    "service": "Cloud benefits",
    "source": "T2-Q68"
  },
  {
    "id": 310,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "When comparing the total cost of ownership (TCO) of an on-premises infrastructure to a cloud architecture, what costs should be considered?",
    "options": [
      "The credit card processing fees for application transactions in the cloud.",
      "The cost of purchasing and installing server hardware in the on-premises data.",
      "The cost of administering the infrastructure, including operating system and software installations, patches, backups, and recovering from failures.",
      "The costs of third-party penetration testing.",
      "The advertising costs associated with an ongoing enterprise-wide campaign."
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "A TCO comparison has to include the hardware purchase and installation costs on-premises, plus the cost of running it: OS and software installs, patches, backups and recovery.\n\nWhy the others are wrong:\n• Card processing fees are the same on-premises or in the cloud.\n• Penetration testing costs are similar either way.\n• Advertising costs have nothing to do with infrastructure.",
    "service": "TCO comparison",
    "source": "T2-Q69"
  },
  {
    "id": 311,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS feature allows a company to take advantage of usage tiers for services across multiple member accounts?",
    "options": [
      "Service control policies (SCPs)",
      "Consolidated billing",
      "All Upfront Reserved Instances",
      "AWS Cost Explorer"
    ],
    "answer": [
      1
    ],
    "explanation": "Consolidated billing combines usage across all member accounts, so volume pricing tiers apply to the total. That lowers costs.\n\nWhy the others are wrong:\n• SCPs control permissions, not pricing.\n• All Upfront RIs are a payment option, not tier aggregation.\n• Cost Explorer analyzes costs. It does not combine usage tiers.",
    "service": "Consolidated billing (AWS Organizations)",
    "source": "T2-Q70"
  },
  {
    "id": 312,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What is one of the customer's responsibilities according to the AWS shared responsibility model?",
    "options": [
      "Virtualization infrastructure",
      "Network infrastructure",
      "Application security",
      "Physical security of hardware"
    ],
    "answer": [
      2
    ],
    "explanation": "Application security (code, configuration, access) is the customer's job. AWS handles the physical, network and virtualization layers.\n\nWhy the others are wrong:\n• Virtualization infrastructure belongs to AWS.\n• Network infrastructure belongs to AWS.\n• Physical hardware security belongs to AWS.",
    "service": "AWS shared responsibility model",
    "source": "T2-Q71"
  },
  {
    "id": 313,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What helps a company provide a lower latency experience to its users globally?",
    "options": [
      "Using an AWS Region that is central to all users",
      "Using a second Availability Zone in the AWS Region that is using used",
      "Enabling caching in the AWS Region that is being used",
      "Using edge locations to put content closer to all users"
    ],
    "answer": [
      3
    ],
    "explanation": "Edge locations, used by CloudFront, cache content close to users around the world, which lowers latency.\n\nWhy the others are wrong:\n• One central Region is still far from many users.\n• A second AZ is in the same geographic area.\n• Caching in a single Region does not help distant users.",
    "service": "Edge locations / Amazon CloudFront",
    "source": "T2-Q72"
  },
  {
    "id": 314,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "How can the AWS Cloud increase user workforce productivity after migration from an on-premises data center?",
    "options": [
      "Users do not have to wait for infrastructure provisioning.",
      "The AWS Cloud infrastructure is much faster than an on-premises data center infrastructure.",
      "AWS takes over application configuration management on behalf of users.",
      "Users do not need to address security and compliance issues."
    ],
    "answer": [
      0
    ],
    "explanation": "In the cloud, resources can be provisioned in minutes, so users do not wait weeks for hardware and get more done.\n\nWhy the others are wrong:\n• Cloud infrastructure is not always faster than on-premises.\n• Application configuration is still the customer's job.\n• Security and compliance stay a shared responsibility.",
    "service": "Agility",
    "source": "T2-Q73"
  },
  {
    "id": 315,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service provides a quick and automated way to create and manage AWS accounts?",
    "options": [
      "AWS QuickSight",
      "Amazon Lightsail",
      "AWS Organizations",
      "Amazon Connect"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Organizations can create new member accounts programmatically and manage them centrally (AWS Control Tower builds on it).\n\nWhy the others are wrong:\n• QuickSight is a BI service.\n• Lightsail offers simple VPS hosting.\n• Amazon Connect is a contact center service.",
    "service": "AWS Organizations",
    "source": "T2-Q74"
  },
  {
    "id": 316,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon RDS feature can be used to achieve high availability?",
    "options": [
      "Multiple Availability Zones",
      "Amazon Reserved Instances",
      "Provisioned IOPS storage",
      "Enhanced monitoring"
    ],
    "answer": [
      0
    ],
    "explanation": "RDS Multi-AZ deployments keep a standby in another AZ and fail over to it automatically, which gives high availability.\n\nWhy the others are wrong:\n• Reserved Instances are a billing discount.\n• Provisioned IOPS improves performance, not availability.\n• Enhanced Monitoring gives metrics.",
    "service": "Amazon RDS Multi-AZ",
    "source": "T2-Q75"
  },
  {
    "id": 317,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Where should users report that AWS resources are being used for malicious purposes?",
    "options": [
      "AWS Abuse team",
      "AWS Shield",
      "AWS Support",
      "AWS Developer Forums"
    ],
    "answer": [
      0
    ],
    "explanation": "Suspected abuse of AWS resources, such as spam, port scanning or DDoS from AWS IPs, should be reported to the AWS Abuse team (AWS Trust & Safety).\n\nWhy the others are wrong:\n• Shield is a DDoS protection service, not a reporting channel.\n• AWS Support handles your own account's issues. Abuse reports go to the Abuse team.\n• Forums are not for reporting abuse.",
    "service": "AWS Trust & Safety (Abuse) team",
    "source": "T2-Q76"
  },
  {
    "id": 318,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service needs to be enabled to track all user account changes within the AWS Management Console?",
    "options": [
      "AWS CloudTrail",
      "Amazon Simple Notification Service (Amazon SNS)",
      "VPC Flow Logs",
      "AWS CloudHSM"
    ],
    "answer": [
      0
    ],
    "explanation": "CloudTrail records API and console activity, including changes to user accounts, so you can audit who did what.\n\nWhy the others are wrong:\n• SNS sends notifications.\n• VPC Flow Logs capture network traffic metadata.\n• CloudHSM provides hardware key storage.",
    "service": "AWS CloudTrail",
    "source": "T2-Q77"
  },
  {
    "id": 319,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is an AWS Cloud design best practice?",
    "options": [
      "Tight coupling of components",
      "Single point of failure",
      "High availability",
      "Overprovisioning of resources"
    ],
    "answer": [
      2
    ],
    "explanation": "Designing for high availability, with no single points of failure, is an AWS best practice.\n\nWhy the others are wrong:\n• Loose coupling is the recommended approach, not tight coupling.\n• Single points of failure should be removed.\n• Elasticity replaces over-provisioning.",
    "service": "Design for failure",
    "source": "T2-Q78"
  },
  {
    "id": 320,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an example of how moving to the AWS Cloud reduces upfront cost?",
    "options": [
      "By replacing large variable costs with lower capital investments",
      "By replacing large capital investments with lower variable costs",
      "By allowing the provisioning of compute and storage at a fixed level to meet peak demand",
      "By replacing the repeated scaling of virtual servers with a simpler fixed-scale model"
    ],
    "answer": [
      1
    ],
    "explanation": "The cloud replaces large upfront capital investments with lower, pay-as-you-go variable costs.\n\nWhy the others are wrong:\n• This reverses the relationship.\n• Fixed provisioning for peak demand is the on-premises model.\n• Fixed-scale designs waste money compared with elastic scaling.",
    "service": "CapEx vs OpEx",
    "source": "T2-Q79"
  },
  {
    "id": 321,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "When designing a typical three-tier web application, which AWS services and/or features improve availability and reduce the impact failures?",
    "options": [
      "AWS Auto Scaling for Amazon EC2 instances",
      "Amazon VPC subnet ACLs to check the health of a service",
      "Distributed resources across multiple Availability Zones",
      "AWS Server Migration Service (AWS SMS) to move Amazon EC2 instances into a different Region",
      "Distributed resources across multiple AWS points of presence"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Auto Scaling replaces unhealthy instances and keeps capacity at the right level. Spreading resources across several AZs means one AZ failing does not take the application down.\n\nWhy the others are wrong:\n• Network ACLs filter traffic. They do not check service health.\n• SMS was a migration tool (now retired) and is not a way to improve availability.\n• Points of presence serve cached content. They do not host the application tiers.",
    "service": "Auto Scaling / Multi-AZ",
    "source": "T2-Q80"
  },
  {
    "id": 322,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which cloud design principle aligns with AWS Cloud best practices?",
    "options": [
      "Create fixed dependencies among application components",
      "Aggregate services on a single instance",
      "Deploy applications in a single Availability Zone",
      "Distribute the compute load across multiple resources"
    ],
    "answer": [
      3
    ],
    "explanation": "Spreading load across multiple resources removes single points of failure and improves scalability.\n\nWhy the others are wrong:\n• Fixed dependencies create tight coupling.\n• Putting everything on one instance creates a single point of failure.\n• A single AZ is a single point of failure.",
    "service": "Distributed architecture",
    "source": "T2-Q81"
  },
  {
    "id": 323,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following are recommended practices for managing IAM users?",
    "options": [
      "Require IAM users to change their passwords after a specified period of time",
      "Prevent IAM users from reusing previous passwords",
      "Recommend that the same password be used on AWS and other sites",
      "Require IAM users to store their passwords in raw text",
      "Disable multi-factor authentication (MFA) for IAM users"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "IAM password policies can require passwords to be changed periodically and can prevent reuse of old passwords. Note that current NIST guidance does not favor forced rotation, but this is the intended answer.\n\nWhy the others are wrong:\n• Reusing passwords across sites is insecure.\n• Passwords should never be stored in plain text.\n• MFA should be turned on, not off.",
    "service": "IAM password policy",
    "source": "T2-Q82"
  },
  {
    "id": 324,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "A company is migrating from on-premises data centers to the AWS Cloud and is looking for hands-on help with the project. How can the company get this support?",
    "options": [
      "Ask for a quote from the AWS Marketplace team to perform a migration into the company's AWS account.",
      "Contact AWS Support and open a case for assistance",
      "Use AWS Professional Services to provide guidance and to set up an AWS Landing Zone in the company's AWS account",
      "Select a partner from the AWS Partner Network (APN) to assist with the migration",
      "Use Amazon Connect to create a new request for proposal (RFP) for expert assistance in migrating to the AWS Cloud."
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "AWS Professional Services and AWS Partners (formerly the APN) give hands-on migration help.\n\nWhy the others are wrong:\n• The Marketplace team does not do migrations.\n• AWS Support troubleshoots problems. It does not carry out migrations.\n• Amazon Connect is a contact center service.",
    "service": "AWS Professional Services / AWS Partners",
    "source": "T2-Q83"
  },
  {
    "id": 325,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How does the AWS Enterprise Support Concierge team help users?",
    "options": [
      "Supporting application development",
      "Providing architecture guidance",
      "Answering billing and account inquires",
      "Answering questions regarding technical support cases"
    ],
    "answer": [
      2
    ],
    "explanation": "The Concierge team handles billing and account questions for Enterprise Support customers.\n\nWhy the others are wrong:\n• Concierge does not support application development.\n• Architecture guidance comes from the TAM and Solutions Architects.\n• Technical cases are handled by support engineers.",
    "service": "Enterprise Support Concierge",
    "source": "T2-Q84"
  },
  {
    "id": 326,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "An application designed to span multiple Availability Zones is described as:",
    "options": [
      "being highly available",
      "having global reach",
      "using an economy of scale",
      "having elasticity"
    ],
    "answer": [
      0
    ],
    "explanation": "Spreading an application across several AZs means it can survive one AZ failing, which makes it highly available.\n\nWhy the others are wrong:\n• Global reach requires multiple Regions or edge locations.\n• Economy of scale is a pricing benefit.\n• Elasticity is about scaling.",
    "service": "High availability",
    "source": "T2-Q85"
  },
  {
    "id": 327,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A new service using AWS must be highly available. Yet, due to regulatory requirements, all of its Amazon EC2 instances must be located in a single geographic area. According to best practices, to meet these requirements, the EC2 instances must be placed in at least two:",
    "options": [
      "AWS Regions",
      "Availability Zones",
      "subnets",
      "placement groups"
    ],
    "answer": [
      1
    ],
    "explanation": "Using multiple AZs inside one Region keeps everything in one geographic area while still giving high availability.\n\nWhy the others are wrong:\n• Multiple Regions would break the single-geography requirement.\n• Subnets can sit in the same AZ.\n• Placement groups do not guarantee that instances are spread across AZs.",
    "service": "Availability Zones",
    "source": "T2-Q86"
  },
  {
    "id": 328,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS tool is used to compare the cost of running an application on-premises to running the application in the AWS Cloud?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Simple Monthly Calculator",
      "AWS Total Cost of Ownership (TCO) Calculator",
      "Cost Explorer"
    ],
    "answer": [
      2
    ],
    "explanation": "The TCO Calculator compared on-premises costs with AWS costs. It has been retired, and AWS now points customers to Migration Evaluator and the Pricing Calculator.\n\nWhy the others are wrong:\n• Trusted Advisor gives optimization checks.\n• The Simple Monthly Calculator (now the Pricing Calculator) estimated AWS costs only.\n• Cost Explorer analyzes AWS spending you have already incurred.",
    "service": "AWS TCO Calculator (now Migration Evaluator)",
    "source": "T2-Q87"
  },
  {
    "id": 329,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company has multiple AWS accounts within AWS Organizations and wants to apply the Amazon EC2 Reserved Instances benefit to a single account only. Which action should be taken?",
    "options": [
      "Purchase the Reserved Instances from master payer account and turn off Reserved Instance sharing.",
      "Enable billing alerts in the AWS Billing and Cost Management console.",
      "Purchase the Reserved Instances in individual linked accounts and turn off Reserved Instance sharing from the payer level.",
      "Enable Reserved Instance sharing in the AWS Billing and Cost Management console."
    ],
    "answer": [
      2
    ],
    "explanation": "Buy the RIs in the linked account that should get the benefit, then turn off RI sharing for that account from the management (payer) account so the discount stays there.\n\nWhy the others are wrong:\n• RIs bought in the payer account with sharing off would only apply to the payer account.\n• Billing alerts do not control how RIs are applied.\n• Turning sharing on spreads the benefit across accounts.",
    "service": "Reserved Instance sharing",
    "source": "T2-Q88"
  },
  {
    "id": 330,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which situation should be reported to the AWS Abuse team?",
    "options": [
      "In Availability Zone has a service disruption",
      "An intrusion attempt is made from an AWS IP address",
      "A user has trouble accessing an Amazon S3 bucket from an AWS IP address",
      "A user needs to change payment methods due to a compromise"
    ],
    "answer": [
      1
    ],
    "explanation": "Intrusion attempts or other malicious activity coming from AWS IP addresses should be reported to the AWS Abuse team.\n\nWhy the others are wrong:\n• Service disruptions are shown in the AWS Health Dashboard.\n• Trouble accessing a bucket is a support or permissions problem.\n• Payment method changes are handled through Billing and Account support.",
    "service": "AWS Trust & Safety (Abuse) team",
    "source": "T2-Q89"
  },
  {
    "id": 331,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "A company is planning to launch an ecommerce site in a single AWS Region to a worldwide user base. Which AWS services will allow the company to reach users and provide low latency and high transfer speeds?",
    "options": [
      "Application Load Balancer",
      "AWS Global Accelerator",
      "AWS Direct Connect",
      "Amazon CloudFront",
      "AWS Lambda"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "CloudFront caches content at edge locations. Global Accelerator sends traffic over the AWS global network. Both give worldwide users lower latency and faster transfers.\n\nWhy the others are wrong:\n• An ALB spreads traffic inside a Region.\n• Direct Connect links on-premises sites to AWS.\n• Lambda is a compute service.",
    "service": "Amazon CloudFront / AWS Global Accelerator",
    "source": "T2-Q90"
  },
  {
    "id": 332,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service or resource is serverless?",
    "options": [
      "AWS Lambda",
      "Amazon EC2 instances",
      "Amazon Lightsail",
      "Amazon ElastiCache"
    ],
    "answer": [
      0
    ],
    "explanation": "Lambda runs code without servers to provision or manage, so it is serverless.\n\nWhy the others are wrong:\n• You manage EC2 instances yourself.\n• Lightsail gives you virtual servers.\n• ElastiCache (in its classic form) runs on provisioned nodes. ElastiCache Serverless exists now, but Lambda is the intended answer.",
    "service": "AWS Lambda",
    "source": "T2-Q91"
  },
  {
    "id": 333,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are components of Amazon VPC?",
    "options": [
      "Objects",
      "Subnets",
      "Buckets",
      "Internet gateways",
      "Access key"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Subnets and internet gateways are VPC components, along with route tables, NAT gateways and so on.\n\nWhy the others are wrong:\n• Objects belong to S3.\n• Buckets belong to S3.\n• Access keys are IAM credentials.",
    "service": "Amazon VPC",
    "source": "T2-Q92"
  },
  {
    "id": 334,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "AWS Budgets can be used to:",
    "options": [
      "prevent a given user from creating a resource",
      "send an alert when the utilization of Reserved Instances drops below a certain percentage",
      "set resource limits in AWS accounts to prevent overspending",
      "split an AWS bill across multiple forms of payment"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Budgets can alert you when RI or Savings Plans utilization or coverage drops below a threshold you set, and when costs or usage go over budget.\n\nWhy the others are wrong:\n• Budgets do not stop users from creating resources.\n• Budgets do not set hard resource limits. Budget actions can apply policies, but the intended answer is alerting.\n• Budgets cannot split a bill across payment methods.",
    "service": "AWS Budgets",
    "source": "T2-Q93"
  },
  {
    "id": 335,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following will enhance the security of access to the AWS Management Console?",
    "options": [
      "AWS Secrets Manager",
      "AWS Certificate Manager",
      "AWS Multi-Factor Authentication (AWS MFA)",
      "Security groups",
      "Password policies"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "MFA and strong password policies make console sign-in more secure.\n\nWhy the others are wrong:\n• Secrets Manager stores application secrets.\n• ACM manages TLS certificates.\n• Security groups control network traffic to instances.",
    "service": "MFA / IAM password policies",
    "source": "T2-Q94"
  },
  {
    "id": 336,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "The AWS Trusted Advisor checks include recommendations regarding which of the following?",
    "options": [
      "Information on Amazon S3 bucket permissions",
      "AWS service outages",
      "Multi-factor authentication enabled on the AWS account root user",
      "Available software patches",
      "Number of users in the account"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Trusted Advisor security checks include S3 bucket permissions and whether MFA is turned on for the root user.\n\nWhy the others are wrong:\n• Outages are shown in the AWS Health Dashboard.\n• Trusted Advisor does not report software patches (that is Systems Manager Patch Manager).\n• The number of users is not a Trusted Advisor check.",
    "service": "AWS Trusted Advisor",
    "source": "T2-Q95"
  },
  {
    "id": 337,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which functions can users perform using AWS KMS?",
    "options": [
      "Create and manage AWS access keys for the AWS account root user",
      "Create and manage AWS access keys for an AWS account IAM user",
      "Create and manage keys for encryption and decryption of data",
      "Create and manage keys for multi-factor authentication"
    ],
    "answer": [
      2
    ],
    "explanation": "KMS creates and manages cryptographic keys used to encrypt and decrypt data.\n\nWhy the others are wrong:\n• Root access keys are managed in IAM security credentials.\n• IAM user access keys are managed in IAM.\n• MFA devices are managed in IAM.",
    "service": "AWS KMS",
    "source": "T2-Q96"
  },
  {
    "id": 338,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "How does AWS Trusted Advisor provide guidance to users of the AWS Cloud?",
    "options": [
      "It identifies software vulnerabilities in applications running on AWS",
      "It provides a list of cost optimization recommendations based on current AWS usage",
      "It detects potential security vulnerabilities caused by permissions settings on account resources",
      "It automatically corrects potential security issues caused by permissions settings on account resources",
      "It provides proactive alerting whenever an Amazon EC2 instance has been compromised"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Trusted Advisor gives cost optimization recommendations and flags security risks such as overly permissive resource settings.\n\nWhy the others are wrong:\n• It does not scan application code for vulnerabilities (that is Inspector).\n• It does not fix problems automatically.\n• It does not detect compromised instances (that is GuardDuty).",
    "service": "AWS Trusted Advisor",
    "source": "T2-Q97"
  },
  {
    "id": 339,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following are advantages of the AWS Cloud?",
    "options": [
      "AWS manages the maintenance of the cloud infrastructure",
      "AWS manages the security of applications built on AWS",
      "AWS manages capacity planning for physical servers",
      "AWS manages the development of applications on AWS",
      "AWS manages cost planning for virtual servers"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "AWS maintains the physical infrastructure and plans capacity for it, so customers do not have to.\n\nWhy the others are wrong:\n• Application security is the customer's job.\n• Application development is the customer's job.\n• Cost planning for virtual servers is the customer's job.",
    "service": "Cloud benefits",
    "source": "T2-Q98"
  },
  {
    "id": 340,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A user deploys an Amazon RDS DB instance in multiple Availability Zones. This strategy involves which pillar of the AWS Well-Architected Framework?",
    "options": [
      "Performance e ciency",
      "Reliability",
      "Cost optimization",
      "Security"
    ],
    "answer": [
      1
    ],
    "explanation": "Multi-AZ deployments add resilience and automatic failover, which falls under the reliability pillar.\n\nWhy the others are wrong:\n• Performance efficiency is about using resources efficiently.\n• Cost optimization is about spending less.\n• Security is about protecting data and systems.",
    "service": "Well-Architected reliability pillar",
    "source": "T2-Q99"
  },
  {
    "id": 341,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services provide a user with connectivity between the AWS Cloud and on-premises resources?",
    "options": [
      "AWS VPN",
      "Amazon Connect",
      "Amazon Cognito",
      "AWS Direct Connect",
      "AWS Managed Services"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "AWS VPN and Direct Connect both connect on-premises networks to AWS.\n\nWhy the others are wrong:\n• Amazon Connect is a contact center service.\n• Cognito handles user identity for apps.\n• AWS Managed Services is an operations service.",
    "service": "AWS VPN / AWS Direct Connect",
    "source": "T2-Q100"
  },
  {
    "id": 342,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service is used to pay AWS bills, and monitor usage and budget costs?",
    "options": [
      "AWS Billing and Cost Management",
      "Consolidated billing",
      "Amazon CloudWatch",
      "Amazon QuickSight"
    ],
    "answer": [
      0
    ],
    "explanation": "The Billing and Cost Management console is where you pay bills, look at usage and manage budgets.\n\nWhy the others are wrong:\n• Consolidated billing is one feature inside it.\n• CloudWatch monitors resources.\n• QuickSight is a BI service.",
    "service": "AWS Billing and Cost Management",
    "source": "T2-Q101"
  },
  {
    "id": 343,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which element of the AWS global infrastructure consists of one or more discrete data centers, each with redundant power, networking, and connectivity, which are housed in separate facilities?",
    "options": [
      "AWS Regions",
      "Availability Zones",
      "Edge locations",
      "Amazon CloudFront"
    ],
    "answer": [
      1
    ],
    "explanation": "An Availability Zone is one or more discrete data centers with redundant power, networking and connectivity, in separate facilities.\n\nWhy the others are wrong:\n• A Region is made up of several AZs.\n• Edge locations are CDN and DNS points of presence.\n• CloudFront is a service, not a part of the infrastructure.",
    "service": "Availability Zones",
    "source": "T2-Q102"
  },
  {
    "id": 344,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon VPC feature enables users to capture information about the IP traffic that reaches Amazon EC2 instances?",
    "options": [
      "Security groups",
      "Elastic network interfaces",
      "Network ACLs",
      "VPC Flow Logs"
    ],
    "answer": [
      3
    ],
    "explanation": "VPC Flow Logs capture information about IP traffic going to and from network interfaces in a VPC.\n\nWhy the others are wrong:\n• Security groups filter traffic but do not log it.\n• ENIs are virtual network cards.\n• Network ACLs filter traffic at the subnet level but do not log it.",
    "service": "VPC Flow Logs",
    "source": "T2-Q103"
  },
  {
    "id": 345,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service can be used to automatically scale an application up and down without making capacity planning decisions?",
    "options": [
      "Amazon AutoScaling",
      "Amazon Redshift",
      "AWS CloudTrail",
      "AWS Lambda"
    ],
    "answer": [
      3
    ],
    "explanation": "Lambda scales automatically with incoming requests, and you make no capacity decisions. This is debated, because EC2 Auto Scaling also scales, but it still needs instance types and min/max capacity.\n\nWhy the others are wrong:\n• EC2 Auto Scaling still needs capacity settings such as instance types and min/max sizes (and \"Amazon AutoScaling\" is not an exact service name).\n• Redshift is a data warehouse.\n• CloudTrail logs API activity.",
    "service": "AWS Lambda",
    "source": "T2-Q104"
  },
  {
    "id": 346,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "AWS Enterprise Support users have access to which service or feature that is not available to users with other AWS Support plans?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Support case",
      "Concierge team",
      "Amazon Connect"
    ],
    "answer": [
      2
    ],
    "explanation": "The Concierge team, which handles billing and account questions, is only included with Enterprise Support.\n\nWhy the others are wrong:\n• Trusted Advisor is available in all plans, with the full set of checks from Business up.\n• Support cases can be opened from the Developer plan upward.\n• Amazon Connect is a contact center service.",
    "service": "Enterprise Support Concierge",
    "source": "T2-Q105"
  },
  {
    "id": 347,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to migrate a MySQL database to AWS but does not have the budget for Database Administrators to handle routine tasks including provisioning, patching, and performing backups. Which AWS service will support this use case?",
    "options": [
      "Amazon RDS",
      "Amazon DynamoDB",
      "Amazon DocumentDB",
      "Amazon ElastiCache"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon RDS for MySQL is a managed database. AWS takes care of provisioning, patching and backups.\n\nWhy the others are wrong:\n• DynamoDB is NoSQL, not MySQL.\n• DocumentDB is compatible with MongoDB.\n• ElastiCache is an in-memory cache.",
    "service": "Amazon RDS",
    "source": "T2-Q106"
  },
  {
    "id": 348,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company wants to expand from one AWS Region into a second AWS Region. What does the company need to do to start supporting the new Region?",
    "options": [
      "Contact an AWS Account Manager to sign a new contract",
      "Move an Availability Zone to the new Region",
      "Begin deploying resources in the second Region",
      "Download the AWS Management Console for the new Region"
    ],
    "answer": [
      2
    ],
    "explanation": "Regions are available on demand. You just start deploying resources there.\n\nWhy the others are wrong:\n• No new contract is needed.\n• AZs cannot be moved between Regions.\n• The console covers all Regions. There is nothing to download.",
    "service": "AWS Regions",
    "source": "T2-Q107"
  },
  {
    "id": 349,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A user must meet compliance and software licensing requirements that state a workload must be hosted on a physical server. Which Amazon EC2 instance pricing option will meet these requirements?",
    "options": [
      "Dedicated Hosts",
      "Dedicated Instances",
      "Spot Instances",
      "Reserved Instances"
    ],
    "answer": [
      0
    ],
    "explanation": "Dedicated Hosts give you a whole physical server and visibility into sockets and cores, which covers licensing and compliance requirements.\n\nWhy the others are wrong:\n• Dedicated Instances run on dedicated hardware but do not give you control over or visibility into the host.\n• Spot Instances run on shared capacity and can be interrupted.\n• Reserved Instances are a pricing option, not a tenancy option.",
    "service": "EC2 Dedicated Hosts",
    "source": "T2-Q108"
  },
  {
    "id": 350,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which AWS service will provide a way to generate encryption keys that can be used to encrypt data?",
    "options": [
      "Amazon Macie",
      "AWS Certificate Manager",
      "AWS Key Management Service (AWS KMS)",
      "AWS Secrets Manager",
      "AWS CloudHSM"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "KMS and CloudHSM both generate and manage encryption keys.\n\nWhy the others are wrong:\n• Macie classifies data.\n• ACM manages TLS certificates, not data encryption keys.\n• Secrets Manager stores secrets such as passwords.",
    "service": "AWS KMS / AWS CloudHSM",
    "source": "T2-Q109"
  },
  {
    "id": 351,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company is planning to migrate from on-premises to the AWS Cloud. Which AWS tool or service provides detailed reports on estimated cost savings after migration?",
    "options": [
      "AWS Total Cost of Ownership (TCO) Calculator",
      "Cost Explorer",
      "AWS Budgets",
      "AWS Migration Hub"
    ],
    "answer": [
      0
    ],
    "explanation": "The TCO Calculator produced detailed reports of estimated savings from migrating. It has been retired, and Migration Evaluator does this job now.\n\nWhy the others are wrong:\n• Cost Explorer analyzes current AWS spending.\n• Budgets track spending against budgets.\n• Migration Hub tracks migration progress.",
    "service": "AWS TCO Calculator (now Migration Evaluator)",
    "source": "T2-Q110"
  },
  {
    "id": 352,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "What can assist in evaluating an application for migration to the cloud?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Professional Services",
      "AWS Systems Manager",
      "AWS Partner Network (APN)",
      "AWS Secrets Manager"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "AWS Professional Services and AWS Partners (formerly the APN) help evaluate applications and plan migrations.\n\nWhy the others are wrong:\n• Trusted Advisor checks resources already in AWS.\n• Systems Manager handles operations.\n• Secrets Manager stores secrets.",
    "service": "AWS Professional Services / AWS Partners",
    "source": "T2-Q111"
  },
  {
    "id": 353,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service helps users meet contractual and regulatory compliance requirements for data security by using dedicated hardware appliances within the AWS Cloud?",
    "options": [
      "AWS Secrets Manager",
      "AWS CloudHSM",
      "AWS Key Management Service (AWS KMS)",
      "AWS Directory Service"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudHSM gives you dedicated, single-tenant FIPS-validated hardware security modules to meet compliance requirements.\n\nWhy the others are wrong:\n• Secrets Manager stores secrets.\n• KMS uses shared, AWS-managed HSMs.\n• Directory Service provides managed Active Directory.",
    "service": "AWS CloudHSM",
    "source": "T2-Q112"
  },
  {
    "id": 354,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the AWS shared responsibility model, the customer manages which of the following?",
    "options": [
      "Decommissioning of physical storage devices",
      "Security group and ACL configuration",
      "Patch management of an Amazon RDS instance operating system",
      "Controlling physical access to data centers",
      "Patch management of an Amazon EC2 instance operating system"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Customers configure security groups and network ACLs, and they patch the operating system on their EC2 instances.\n\nWhy the others are wrong:\n• AWS decommissions physical storage devices.\n• AWS patches the OS of RDS instances.\n• AWS controls physical access to data centers.",
    "service": "AWS shared responsibility model",
    "source": "T2-Q113"
  },
  {
    "id": 355,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is suitable for an event-driven workload?",
    "options": [
      "Amazon EC2",
      "AWS Elastic Beanstalk",
      "AWS Lambda",
      "Amazon Lumberyard"
    ],
    "answer": [
      2
    ],
    "explanation": "Lambda runs code in response to events, for example from S3, SNS or API Gateway, so it suits event-driven workloads.\n\nWhy the others are wrong:\n• EC2 runs continuously and is not event-driven by nature.\n• Elastic Beanstalk hosts long-running applications.\n• Lumberyard was a game engine (now discontinued).",
    "service": "AWS Lambda",
    "source": "T2-Q114"
  },
  {
    "id": 356,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is a value proposition of the AWS Cloud?",
    "options": [
      "AWS is responsible for security in the AWS Cloud",
      "No long-term contract is required",
      "Provision new servers in days",
      "AWS manages user applications in the AWS Cloud"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS needs no long-term contracts. You pay for what you use.\n\nWhy the others are wrong:\n• Security IN the cloud is the customer's job.\n• Servers can be launched in minutes, not days.\n• Customer applications are managed by the customer.",
    "service": "Pay-as-you-go",
    "source": "T2-Q115"
  },
  {
    "id": 357,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is a characteristic of Amazon S3 cross-region replication?",
    "options": [
      "Both source and destination S3 buckets must have versioning disabled",
      "The source and destination S3 buckets cannot be in different AWS Regions",
      "S3 buckets configured for cross-region replication can be owned by a single AWS account or by different accounts",
      "The source S3 bucket owner must have the source and destination AWS Regions disabled for their account"
    ],
    "answer": [
      2
    ],
    "explanation": "With Cross-Region Replication, the source and destination buckets can belong to the same AWS account or to different accounts.\n\nWhy the others are wrong:\n• Versioning must be turned on for both buckets.\n• The buckets are, by definition, in different Regions.\n• The Regions must be enabled, not disabled.",
    "service": "S3 Cross-Region Replication",
    "source": "T2-Q116"
  },
  {
    "id": 358,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What is a user responsible for when running an application in the AWS Cloud?",
    "options": [
      "Managing physical hardware",
      "Updating the underlying hypervisor",
      "Providing a list of users approved for data center access",
      "Managing application software updates"
    ],
    "answer": [
      3
    ],
    "explanation": "Customers are responsible for updating their own application software.\n\nWhy the others are wrong:\n• AWS manages physical hardware.\n• AWS updates the hypervisor.\n• Customers do not get data center access.",
    "service": "AWS shared responsibility model",
    "source": "T2-Q117"
  },
  {
    "id": 359,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company that does business online needs to quickly deliver new functionality in an iterative manner, minimizing the time to market. Which AWS Cloud feature can provide this?",
    "options": [
      "Elasticity",
      "High availability",
      "Agility",
      "Reliability"
    ],
    "answer": [
      2
    ],
    "explanation": "Agility means you can experiment and deliver new features quickly, which shortens time to market.\n\nWhy the others are wrong:\n• Elasticity is about scaling.\n• High availability is about uptime.\n• Reliability is about recovering from failure.",
    "service": "Agility",
    "source": "T2-Q118"
  },
  {
    "id": 360,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which features or services can be used to monitor costs and expenses for an AWS account?",
    "options": [
      "AWS Cost and Usage report",
      "AWS product pages",
      "AWS Simple Monthly Calculator",
      "Billing alerts and Amazon CloudWatch alarms",
      "AWS Price List API"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "The Cost and Usage Report gives detailed cost data. Billing alerts and CloudWatch billing alarms notify you when spending goes past a threshold.\n\nWhy the others are wrong:\n• Product pages show list prices, not your costs.\n• The calculator estimates future costs. It does not monitor actual costs.\n• The Price List API returns list prices, not account spending.",
    "service": "AWS Cost and Usage Report / billing alarms",
    "source": "T2-Q119"
  },
  {
    "id": 361,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Amazon Route 53 enables users to:",
    "options": [
      "encrypt data in transit",
      "register DNS domain names",
      "generate and manage SSL certificates",
      "establish a dedicated network connection to AWS"
    ],
    "answer": [
      1
    ],
    "explanation": "Route 53 is a DNS service that also lets you register domain names.\n\nWhy the others are wrong:\n• Encryption in transit comes from TLS (for example with ACM).\n• Certificates are managed by ACM.\n• Dedicated connections come from Direct Connect.",
    "service": "Amazon Route 53",
    "source": "T2-Q120"
  },
  {
    "id": 362,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service helps identify malicious or unauthorized activities in AWS accounts and workloads?",
    "options": [
      "Amazon Rekognition",
      "AWS Trusted Advisor",
      "Amazon GuardDuty",
      "Amazon CloudWatch"
    ],
    "answer": [
      2
    ],
    "explanation": "GuardDuty continuously monitors for malicious or unauthorized activity in AWS accounts and workloads.\n\nWhy the others are wrong:\n• Rekognition analyzes images and video.\n• Trusted Advisor checks configuration against best practices.\n• CloudWatch monitors metrics and logs. It does not detect threats.",
    "service": "Amazon GuardDuty",
    "source": "T2-Q121"
  },
  {
    "id": 363,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company wants to try a third-party ecommerce solution before deciding to use it long term. Which AWS service or tool will support this effort?",
    "options": [
      "AWS Marketplace",
      "AWS Partner Network (APN)",
      "AWS Managed Services",
      "AWS Service Catalog"
    ],
    "answer": [
      0
    ],
    "explanation": "Many AWS Marketplace products offer free trials, so you can try third-party software before committing.\n\nWhy the others are wrong:\n• AWS Partners are partner companies, not a place to trial software.\n• Managed Services runs operations for you.\n• Service Catalog holds an organization's own approved products.",
    "service": "AWS Marketplace",
    "source": "T2-Q122"
  },
  {
    "id": 364,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a managed NoSQL database?",
    "options": [
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon RDS for MariaDB"
    ],
    "answer": [
      1
    ],
    "explanation": "DynamoDB is a fully managed NoSQL key-value and document database.\n\nWhy the others are wrong:\n• Redshift is a data warehouse.\n• Aurora is a relational database.\n• RDS for MariaDB is a relational database.",
    "service": "Amazon DynamoDB",
    "source": "T2-Q123"
  },
  {
    "id": 365,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service should be used to create a billing alarm?",
    "options": [
      "AWS Trusted Advisor",
      "AWS CloudTrail",
      "Amazon CloudWatch",
      "Amazon QuickSight"
    ],
    "answer": [
      2
    ],
    "explanation": "Billing alarms are CloudWatch alarms on the EstimatedCharges metric, which AWS publishes once billing alerts are enabled. AWS Budgets is the newer alternative, but among these options CloudWatch is the one that creates the alarm.\n\nWhy the others are wrong:\n• Trusted Advisor gives best-practice checks; it does not create alarms.\n• CloudTrail records API activity, not spending.\n• QuickSight is for BI dashboards, not alarms.",
    "service": "Amazon CloudWatch",
    "source": "T2-Q124"
  },
  {
    "id": 366,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company is hosting a web application in a Docker container on Amazon EC2. AWS is responsible for which of the following tasks?",
    "options": [
      "Scaling the web application and services developed with Docker",
      "Provisioning or scheduling containers to run on clusters and maintain their availability",
      "Performing hardware maintenance in the AWS facilities that run the AWS Cloud",
      "Managing the guest operating system, including updates and security patches"
    ],
    "answer": [
      2
    ],
    "explanation": "With containers on self-managed EC2, AWS is responsible only for the physical infrastructure, including hardware maintenance in its facilities. Everything from the guest OS upward, including the Docker setup, belongs to the customer.\n\nWhy the others are wrong:\n• Scaling the application is the customer's job.\n• Container scheduling on self-managed EC2 is the customer's job (it would be handled for you only with a managed orchestrator).\n• The guest OS and its patches are the customer's responsibility on EC2.",
    "service": "Shared responsibility model",
    "source": "T2-Q125"
  },
  {
    "id": 367,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Users are reporting latency when connecting to a website with a global customer base. Which AWS service will improve the customer experience by reducing latency?",
    "options": [
      "Amazon CloudFront",
      "AWS Direct Connect",
      "Amazon EC2 Auto Scaling",
      "AWS Transit Gateway"
    ],
    "answer": [
      0
    ],
    "explanation": "CloudFront is a CDN that serves content from edge locations close to users around the world, which lowers latency for a global audience.\n\nWhy the others are wrong:\n• Direct Connect is a private link from a customer's own network, not a fix for public users.\n• Auto Scaling adds capacity but does not move content nearer to distant users.\n• Transit Gateway connects VPCs and on-premises networks; it does not speed up delivery to end users.",
    "service": "Amazon CloudFront",
    "source": "T2-Q126"
  },
  {
    "id": 368,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which actions represent best practices for using AWS IAM?",
    "options": [
      "Configure a strong password policy",
      "Share the security credentials among users of AWS accounts who are in the same Region",
      "Use access keys to log in to the AWS Management Console",
      "Rotate access keys on a regular basis",
      "Avoid using IAM roles to delegate permissions"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "A strong password policy and regular access key rotation are both standard IAM best practices. They limit the damage from weak or leaked credentials.\n\nWhy the others are wrong:\n• Credentials should never be shared between users.\n• The console uses a password (plus MFA), not access keys.\n• IAM roles are the recommended way to delegate permissions.",
    "service": "AWS IAM",
    "source": "T2-Q127"
  },
  {
    "id": 369,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS feature or service can be used to capture information about incoming and outgoing traffic in an AWS VPC infrastructure?",
    "options": [
      "AWS Con g",
      "VPC Flow Logs",
      "AWS Trusted Advisor",
      "AWS CloudTrail"
    ],
    "answer": [
      1
    ],
    "explanation": "VPC Flow Logs capture IP traffic information for network interfaces, subnets or whole VPCs, covering both accepted and rejected traffic in each direction.\n\nWhy the others are wrong:\n• AWS Config tracks resource configuration changes, not traffic.\n• Trusted Advisor gives best-practice recommendations, not traffic logs.\n• CloudTrail logs API calls, not network packets.",
    "service": "VPC Flow Logs",
    "source": "T2-Q128"
  },
  {
    "id": 370,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to use an AWS service to monitor the health of application endpoints, with the ability to route traffic to healthy regional endpoints to improve application availability. Which service will support these requirements?",
    "options": [
      "Amazon Inspector",
      "Amazon CloudWatch",
      "AWS Global Accelerator",
      "Amazon CloudFront"
    ],
    "answer": [
      2
    ],
    "explanation": "Global Accelerator continuously health-checks regional endpoints and sends traffic only to healthy ones, failing over across Regions automatically. This improves application availability.\n\nWhy the others are wrong:\n• Inspector scans for vulnerabilities; it does not route traffic.\n• CloudWatch monitors and alarms but does not route traffic itself.\n• CloudFront caches content; it is not mainly a health-based regional endpoint router.",
    "service": "AWS Global Accelerator",
    "source": "T2-Q129"
  },
  {
    "id": 371,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "According to the AWS Well-Architected Framework, what change management steps should be taken to achieve reliability in the AWS Cloud?",
    "options": [
      "Use AWS Con g to generate an inventory of AWS resources",
      "Use service limits to prevent users from creating or making changes to AWS resources",
      "Use AWS CloudTrail to record AWS API calls into an auditable log file",
      "Use AWS Certificate Manager to whitelist approved AWS resources and services",
      "Use Amazon GuardDuty to validate configuration changes made to AWS resources"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Reliability depends on knowing what resources you have and tracking changes to them. AWS Config keeps a resource inventory with configuration history, and CloudTrail keeps an auditable log of API calls.\n\nWhy the others are wrong:\n• Service limits (quotas) cap usage; they are not a change-control mechanism.\n• Certificate Manager manages SSL/TLS certificates, not allow-lists of resources.\n• GuardDuty detects threats; it does not validate configuration changes.",
    "service": "AWS Well-Architected Framework (Reliability)",
    "source": "T2-Q130"
  },
  {
    "id": 372,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which service can be used to monitor and receive alerts for AWS account root user AWS Management Console sign-in events?",
    "options": [
      "Amazon CloudWatch",
      "AWS Con g",
      "AWS Trusted Advisor",
      "AWS IAM"
    ],
    "answer": [
      0
    ],
    "explanation": "Root sign-in events are recorded by CloudTrail. You can send them to CloudWatch (Logs metric filters or EventBridge rules) to raise an alarm and notify through SNS, which makes CloudWatch the alerting service here.\n\nWhy the others are wrong:\n• AWS Config tracks resource configuration, not console sign-in alerts.\n• Trusted Advisor checks whether root MFA is on, but it does not alert on each sign-in.\n• IAM manages identities but does not send alerts on sign-in events.",
    "service": "Amazon CloudWatch",
    "source": "T2-Q131"
  },
  {
    "id": 373,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which design principle should be considered when architecting in the AWS Cloud?",
    "options": [
      "Think of servers as non-disposable resources",
      "Use synchronous integration of services",
      "Design loosely coupled components",
      "Implement the least permissive rules for security groups"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS architecture guidance recommends loosely coupled components, so a failure or change in one part does not cascade to the others.\n\nWhy the others are wrong:\n• Servers should be treated as disposable, not permanent.\n• Asynchronous integration, for example with queues, is preferred over synchronous.\n• 'Least permissive' is the wrong wording; the principle is least privilege, and the stem asks about architecture design.",
    "service": "Loose coupling",
    "source": "T2-Q132"
  },
  {
    "id": 374,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services can be used to move data from on-premises data centers to AWS?",
    "options": [
      "AWS Snowball",
      "AWS Lambda",
      "AWS ElastiCache",
      "AWS Database Migration Service (AWS DMS)",
      "Amazon API Gateway"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Snowball devices move large amounts of data offline from on-premises into AWS. AWS DMS migrates databases from on-premises sources to AWS over the network.\n\nWhy the others are wrong:\n• Lambda runs code; it is not a migration service.\n• ElastiCache is an in-memory cache.\n• API Gateway publishes APIs; it does not migrate data.",
    "service": "AWS Snowball / AWS DMS",
    "source": "T2-Q133"
  },
  {
    "id": 375,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which methods can be used to identify AWS costs by departments?",
    "options": [
      "Enable multi-factor authentication for the AWS account root user.",
      "Create separate accounts for each department.",
      "Use Reserved Instances whenever possible.",
      "Use tags to associate each instance with a particular department.",
      "Pay bills using purchase orders."
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Giving each department its own account (under consolidated billing) splits costs by account. Cost allocation tags attribute costs to departments within a shared account.\n\nWhy the others are wrong:\n• MFA is a security control and has nothing to do with cost attribution.\n• Reserved Instances lower cost but do not show who spent it.\n• Purchase orders are a way to pay, not a way to break down costs.",
    "service": "Cost allocation tags / multi-account",
    "source": "T2-Q134"
  },
  {
    "id": 376,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A batch workload takes 5 hours to finish on an Amazon EC2 instance. The amount of data to be processed doubles monthly and the processing time is proportional. What is the best cloud architecture to address this consistently growing demand?",
    "options": [
      "Run the application on a bigger EC2 instance size.",
      "Switch to an EC2 instance family that better matches batch requirements.",
      "Distribute the application across multiple EC2 instances and run the workload in parallel.",
      "Run the application on a bare metal EC2 instance."
    ],
    "answer": [
      2
    ],
    "explanation": "When the workload doubles every month, any single instance will eventually be too small. Spreading the work across several instances and running in parallel (scaling out) can keep growing with demand.\n\nWhy the others are wrong:\n• A bigger instance only delays the problem; vertical scaling has a ceiling.\n• A better-matched instance family is a one-time gain and does not keep up with doubling data.\n• A bare metal instance is still one machine with a fixed limit.",
    "service": "Horizontal scaling",
    "source": "T2-Q135"
  },
  {
    "id": 377,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Each department within a company has its own independent AWS account and its own payment method. New company leadership wants to centralize departmental governance and consolidate payments. How can this be achieved using AWS services or features?",
    "options": [
      "Forward monthly invoices for each account. Then create IAM roles to allow cross-account access.",
      "Create a new AWS account. Then configure AWS Organizations and invite all existing accounts to join.",
      "Configure AWS Organizations in each of the existing accounts. Then link all accounts together.",
      "Use Cost Explorer to combine costs from all accounts. Then replicate IAM policies across accounts."
    ],
    "answer": [
      1
    ],
    "explanation": "Create a management account, enable AWS Organizations, and invite the existing accounts. This gives central governance (for example SCPs) and consolidated billing with a single payment method.\n\nWhy the others are wrong:\n• Forwarding invoices and using cross-account roles does not consolidate payment.\n• An account can belong to only one organization; you do not set up Organizations in every account.\n• Cost Explorer reports on costs but does not combine payment or govern accounts.",
    "service": "AWS Organizations",
    "source": "T2-Q136"
  },
  {
    "id": 378,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "The ability to horizontally scale Amazon EC2 instances based on demand is an example of which concept in the AWS Cloud value proposition?",
    "options": [
      "Economy of scale",
      "Elasticity",
      "High availability",
      "Agility"
    ],
    "answer": [
      1
    ],
    "explanation": "Elasticity means adding or removing resources automatically as demand changes, and scaling EC2 instances out and in is the classic example.\n\nWhy the others are wrong:\n• Economy of scale is about AWS's size lowering prices.\n• High availability is about staying up through failures.\n• Agility is about how fast you can experiment and deliver.",
    "service": "Elasticity",
    "source": "T2-Q137"
  },
  {
    "id": 379,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "An ecommerce company anticipates a huge increase in web traffic for two very popular upcoming shopping holidays. Which AWS service or feature can be configured to dynamically adjust resources to meet this change in demand?",
    "options": [
      "AWS CloudTrail",
      "Amazon EC2 Auto Scaling",
      "Amazon Forecast",
      "AWS Con g"
    ],
    "answer": [
      1
    ],
    "explanation": "EC2 Auto Scaling adds and removes instances on a schedule or according to demand, so it can handle holiday traffic peaks.\n\nWhy the others are wrong:\n• CloudTrail logs API calls.\n• Amazon Forecast predicts time-series values but does not adjust resources.\n• AWS Config tracks configuration changes.",
    "service": "Amazon EC2 Auto Scaling",
    "source": "T2-Q138"
  },
  {
    "id": 380,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service enables users to securely connect to AWS resources over the public internet?",
    "options": [
      "Amazon VPC peering",
      "AWS Direct Connect",
      "AWS VPN",
      "Amazon Pinpoint"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS VPN (Site-to-Site and Client VPN) creates encrypted tunnels over the public internet into AWS.\n\nWhy the others are wrong:\n• VPC peering connects VPCs over the AWS network, not from the internet.\n• Direct Connect is a private dedicated link, not an internet connection.\n• Pinpoint is a customer messaging and engagement service.",
    "service": "AWS VPN",
    "source": "T2-Q139"
  },
  {
    "id": 381,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which tool is used to forecast AWS spending?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Organizations",
      "Cost Explorer",
      "Amazon Inspector"
    ],
    "answer": [
      2
    ],
    "explanation": "Cost Explorer shows historical spend and forecasts future spending based on past usage.\n\nWhy the others are wrong:\n• Trusted Advisor recommends savings but does not forecast spend.\n• Organizations manages accounts and consolidated billing.\n• Inspector scans for vulnerabilities.",
    "service": "AWS Cost Explorer",
    "source": "T2-Q140"
  },
  {
    "id": 382,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company is running an ecommerce application hosted in Europe. To decrease latency for users who access the website from other parts of the world, the company would like to cache frequently accessed static content closer to the users. Which AWS service will support these requirements?",
    "options": [
      "Amazon ElastiCache",
      "Amazon CloudFront",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudFront caches static content at edge locations worldwide, which cuts latency for users far from the Europe origin.\n\nWhy the others are wrong:\n• ElastiCache is an in-memory cache inside a Region, mostly for application data.\n• EFS is a regional shared file system.\n• EBS is block storage attached to EC2 instances.",
    "service": "Amazon CloudFront",
    "source": "T2-Q141"
  },
  {
    "id": 383,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is a component of the AWS Global Infrastructure?",
    "options": [
      "Amazon Alexa",
      "AWS Regions",
      "Amazon Lightsail",
      "AWS Organizations"
    ],
    "answer": [
      1
    ],
    "explanation": "The AWS Global Infrastructure consists of Regions, Availability Zones, edge locations and similar sites. Regions are a core component.\n\nWhy the others are wrong:\n• Alexa is a consumer voice assistant.\n• Lightsail is a compute service.\n• Organizations is an account management service.",
    "service": "AWS Global Infrastructure",
    "source": "T2-Q142"
  },
  {
    "id": 384,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service will help users determine if an application running on an Amazon EC2 instance has sufficient CPU capacity?",
    "options": [
      "Amazon CloudWatch",
      "AWS Con g",
      "AWS CloudTrail",
      "Amazon Inspector"
    ],
    "answer": [
      0
    ],
    "explanation": "CloudWatch collects CPU utilization metrics for EC2 and can alarm on them, which shows whether capacity is enough. AWS Compute Optimizer can also help with rightsizing.\n\nWhy the others are wrong:\n• AWS Config records configuration, not performance.\n• CloudTrail records API calls.\n• Inspector checks security vulnerabilities.",
    "service": "Amazon CloudWatch",
    "source": "T2-Q143"
  },
  {
    "id": 385,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Why is it bene cial to use Elastic Load Balancers with applications?",
    "options": [
      "They allow for the conversion from Application Load Balancers to Classic Load Balancers.",
      "They are capable of handling constant changes in network traffic patterns.",
      "They automatically adjust capacity.",
      "They are provided at no charge to users."
    ],
    "answer": [
      1
    ],
    "explanation": "ELB spreads incoming traffic across targets and scales itself to cope with changing traffic patterns. This item is debated: some sources pick 'They automatically adjust capacity', but ELB scales only its own capacity, not the application's, so the accepted answer is handling changing traffic patterns.\n\nWhy the others are wrong:\n• You cannot convert an ALB into a Classic Load Balancer, and that would not be a benefit anyway.\n• ELB does not add capacity to your application; Auto Scaling does that.\n• Load balancers are billed by the hour and by LCU, so they are not free.",
    "service": "Elastic Load Balancing",
    "source": "T2-Q144"
  },
  {
    "id": 386,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which tasks are the customer's responsibility in the AWS shared responsibility model?",
    "options": [
      "Infrastructure facilities access management",
      "Cloud infrastructure hardware lifecycle management",
      "Configuration management of user's applications",
      "Networking infrastructure protection",
      "Security groups configuration"
    ],
    "answer": [
      2,
      4
    ],
    "explanation": "Customers are responsible for configuring their own applications and for their security group rules. AWS looks after facilities, hardware and the underlying network.\n\nWhy the others are wrong:\n• Physical facility access is AWS's job.\n• Managing the hardware lifecycle is AWS's job.\n• Protecting the network infrastructure is AWS's job.",
    "service": "Shared responsibility model",
    "source": "T2-Q145"
  },
  {
    "id": 387,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "IT systems should be designed to reduce interdependencies, so that a change or failure in one component does not cascade to other components. This is an example of which principle of cloud architecture design?",
    "options": [
      "Scalability",
      "Loose coupling",
      "Automation",
      "Automatic scaling"
    ],
    "answer": [
      1
    ],
    "explanation": "Reducing interdependencies so that a failure does not cascade is the definition of loose coupling.\n\nWhy the others are wrong:\n• Scalability is about handling growth.\n• Automation is about removing manual steps.\n• Automatic scaling adjusts capacity; it does not reduce dependencies.",
    "service": "Loose coupling",
    "source": "T2-Q146"
  },
  {
    "id": 388,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which AWS service or feature can enhance network security by blocking requests from a particular network for a web application on AWS?",
    "options": [
      "AWS WAF",
      "AWS Trusted Advisor",
      "AWS Direct Connect",
      "AWS Organizations",
      "Network ACLs"
    ],
    "answer": [
      0,
      4
    ],
    "explanation": "AWS WAF can block requests from particular IP ranges to a web application, and network ACLs can deny traffic from specific CIDR blocks at the subnet level.\n\nWhy the others are wrong:\n• Trusted Advisor only recommends; it does not block traffic.\n• Direct Connect is a private connectivity service.\n• Organizations manages accounts, not network traffic.",
    "service": "AWS WAF / Network ACLs",
    "source": "T2-Q147"
  },
  {
    "id": 389,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "An application runs on multiple Amazon EC2 instances that access a shared file system simultaneously. Which AWS storage service should be used?",
    "options": [
      "Amazon EBS",
      "Amazon EFS",
      "Amazon S3",
      "AWS Artifact"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon EFS is a managed NFS file system that many EC2 instances can mount and use at the same time.\n\nWhy the others are wrong:\n• EBS volumes are block storage, normally attached to one instance (Multi-Attach is limited and is not a shared file system).\n• S3 is object storage, not a POSIX file system.\n• Artifact is a compliance document portal.",
    "service": "Amazon EFS",
    "source": "T2-Q148"
  },
  {
    "id": 390,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "A web application is hosted on AWS using an Elastic Load Balancer, multiple Amazon EC2 instances, and Amazon RDS. Which security measures fall under the responsibility of AWS?",
    "options": [
      "Running a virus scan on EC2 instances",
      "Protecting against IP spoo ng and packet sni ng",
      "Installing the latest security patches on the RDS instance",
      "Encrypting communication between the EC2 instances and the Elastic Load Balancer",
      "Configuring a security group and a network access control list (NACL) for EC2"
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "AWS protects the network infrastructure against IP spoofing and packet sniffing. Because RDS is a managed service, AWS also patches the RDS database engine and its OS.\n\nWhy the others are wrong:\n• Virus scans on EC2 are the customer's job.\n• Encrypting traffic between EC2 and the ELB is configured by the customer.\n• Security groups and NACLs are configured by the customer.",
    "service": "Shared responsibility model",
    "source": "T2-Q149"
  },
  {
    "id": 391,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is the benefit of elasticity in the AWS Cloud?",
    "options": [
      "Ensure web traffic is automatically spread across multiple AWS Regions.",
      "Minimize storage costs by automatically archiving log data.",
      "Enable AWS to automatically select the most cost-effective services.",
      "Automatically adjust the required compute capacity to maintain consistent performance."
    ],
    "answer": [
      3
    ],
    "explanation": "Elasticity automatically adjusts compute capacity to match demand, so performance stays steady without paying for idle resources.\n\nWhy the others are wrong:\n• Spreading traffic across Regions is done with routing and global services, not elasticity.\n• Archiving logs is a storage lifecycle feature.\n• AWS does not choose services for you.",
    "service": "Elasticity",
    "source": "T2-Q150"
  },
  {
    "id": 392,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "The continual reduction of AWS Cloud pricing is due to:",
    "options": [
      "pay-as-you go pricing",
      "the AWS global infrastructure",
      "economies of scale",
      "reserved storage pricing"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS's huge aggregate usage brings economies of scale, which lower its costs and let it keep cutting prices.\n\nWhy the others are wrong:\n• Pay-as-you-go is a pricing model, not the reason prices fall.\n• The global infrastructure itself is not why prices drop.\n• 'Reserved storage pricing' is not the cause of overall price cuts.",
    "service": "Economies of scale",
    "source": "T2-Q151"
  },
  {
    "id": 393,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company needs an Amazon S3 bucket that cannot have any public objects due to compliance requirements. How can this be accomplished?",
    "options": [
      "Enable S3 Block Public Access from the AWS Management Console.",
      "Hold a team meeting to discuss the importance if only uploading private S3 objects.",
      "Require all S3 objects to be manually approved before uploading.",
      "Create a service to monitor all S3 uploads and remove any public uploads."
    ],
    "answer": [
      0
    ],
    "explanation": "S3 Block Public Access overrides ACLs and bucket policies so that no object in the bucket can be made public. It is enforced centrally and is now on by default for new buckets.\n\nWhy the others are wrong:\n• A team meeting does not enforce anything.\n• Manual approval does not scale and is not a technical control.\n• A custom removal service is reactive and leaves gaps.",
    "service": "S3 Block Public Access",
    "source": "T2-Q152"
  },
  {
    "id": 394,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A Cloud Practitioner identifies a billing issue after examining the AWS Cost and Usage report in the AWS Management Console. Which action can be taken to resolve this?",
    "options": [
      "Open a detailed case related to billing and submit it to AWS Support for help.",
      "Upload data describing the issue to a new object in a private Amazon S3 bucket.",
      "Create a pricing application and deploy it to a right-sized Amazon EC2 instance for more information.",
      "Proceed with creating a new dashboard in Amazon QuickSight."
    ],
    "answer": [
      0
    ],
    "explanation": "Billing and account questions can be raised as a case with AWS Support on every plan, including Basic.\n\nWhy the others are wrong:\n• Putting data in a private S3 bucket does not contact anyone.\n• Building an application does not fix a billing problem.\n• A QuickSight dashboard only visualizes the data.",
    "service": "AWS Support (billing)",
    "source": "T2-Q153"
  },
  {
    "id": 395,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What does the AWS Simple Monthly Calculator do?",
    "options": [
      "Compares on-premises costs to colocation environments",
      "Estimates monthly billing based on projected usage",
      "Estimates power consumption at existing data centers",
      "Estimates CPU utilization"
    ],
    "answer": [
      1
    ],
    "explanation": "The Simple Monthly Calculator estimated a monthly bill from projected usage. It has been retired and replaced by the AWS Pricing Calculator, which does the same job.\n\nWhy the others are wrong:\n• Comparing on-premises with colocation was never its purpose.\n• It did not estimate power consumption.\n• It did not estimate CPU utilization.",
    "service": "AWS Pricing Calculator",
    "source": "T2-Q154"
  },
  {
    "id": 396,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Who is responsible for patching the guest operating system for Amazon RDS?",
    "options": [
      "The AWS Product team",
      "The customer Database Administrator",
      "Managed partners",
      "AWS Support"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon RDS is managed, so AWS patches the underlying guest OS (and the database engine during maintenance windows). Of these options, 'The AWS Product team' is the one that means AWS.\n\nWhy the others are wrong:\n• Customers do not patch the RDS host OS.\n• Partners do not patch RDS.\n• AWS Support handles support cases, not patching.",
    "service": "Amazon RDS / shared responsibility",
    "source": "T2-Q155"
  },
  {
    "id": 397,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services may be scaled using AWS Auto Scaling?",
    "options": [
      "Amazon EC2",
      "Amazon DynamoDB",
      "Amazon S3",
      "Amazon Route 53",
      "Amazon Redshift"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "AWS Auto Scaling can scale EC2 Auto Scaling groups, DynamoDB table and index throughput, Aurora replicas, ECS services and Spot Fleets.\n\nWhy the others are wrong:\n• S3 scales automatically and is not managed by AWS Auto Scaling.\n• Route 53 is a global service that needs no scaling.\n• Redshift is resized separately (elastic resize, concurrency scaling), not through AWS Auto Scaling.",
    "service": "AWS Auto Scaling",
    "source": "T2-Q156"
  },
  {
    "id": 398,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are benefits of AWS Global Accelerator?",
    "options": [
      "Reduced cost to run services on AWS",
      "Improved availability of applications deployed on AWS",
      "Higher durability of data stored on AWS",
      "Decreased latency to reach applications deployed on AWS",
      "Higher security of data stored on AWS"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Global Accelerator sends users onto the AWS global network at the nearest edge, which lowers latency. Its health-based failover between endpoints improves availability.\n\nWhy the others are wrong:\n• It is an additional paid service, not a way to save money.\n• It has nothing to do with data durability.\n• It does not secure stored data.",
    "service": "AWS Global Accelerator",
    "source": "T2-Q157"
  },
  {
    "id": 399,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A user who wants to get help with billing and reactivate a suspended account should submit an account and billing request to:",
    "options": [
      "the AWS Support forum",
      "AWS Abuse",
      "an AWS Solutions Architect",
      "AWS Support"
    ],
    "answer": [
      3
    ],
    "explanation": "Billing questions and reactivating a suspended account are handled through an Account and Billing case with AWS Support, available on every plan.\n\nWhy the others are wrong:\n• Forums (now re:Post) are community help and cannot reactivate accounts.\n• AWS Abuse handles reports of abusive activity.\n• Solutions Architects help with architecture, not billing cases.",
    "service": "AWS Support",
    "source": "T2-Q158"
  },
  {
    "id": 400,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS Cloud best practice uses the elasticity and agility of cloud computing?",
    "options": [
      "Provision capacity based on past usage and theoretical peaks",
      "Dynamically and predictively scale to meet usage demands",
      "Build the application and infrastructure in a data center that grants physical access",
      "Break apart the application into loosely coupled components"
    ],
    "answer": [
      1
    ],
    "explanation": "Scaling dynamically and predictively to match demand is how you use the elasticity and agility of the cloud.\n\nWhy the others are wrong:\n• Provisioning for theoretical peaks is the old on-premises approach.\n• Physical data center access is not a cloud practice.\n• Loose coupling is a good practice, but it is about resilience, not elasticity.",
    "service": "Elasticity",
    "source": "T2-Q159"
  },
  {
    "id": 401,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which method helps to optimize costs of users moving to the AWS Cloud?",
    "options": [
      "Paying only for what is used",
      "Purchasing hardware before it is needed",
      "Manually provisioning cloud resources",
      "Purchasing for the maximum possible load"
    ],
    "answer": [
      0
    ],
    "explanation": "Paying only for the resources you use avoids upfront purchases and idle capacity, and this is one of the main ways the cloud cuts costs.\n\nWhy the others are wrong:\n• Buying hardware before you need it is the on-premises model.\n• Manual provisioning tends to cause over-provisioning.\n• Buying for maximum load wastes money most of the time.",
    "service": "Pay-as-you-go",
    "source": "T2-Q160"
  },
  {
    "id": 402,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the AWS shared responsibility model, which of the following is a customer responsibility?",
    "options": [
      "Installing security patches for the Xen and KVM hypervisors",
      "Installing operating system patches for Amazon DynamoDB",
      "Installing operating system security patches for Amazon EC2 database instances",
      "Installing operating system security patches for Amazon RDS database instances"
    ],
    "answer": [
      2
    ],
    "explanation": "On EC2 (IaaS) the customer patches the guest OS, including on instances that run databases.\n\nWhy the others are wrong:\n• Hypervisors are patched by AWS.\n• DynamoDB is serverless; AWS handles everything below it.\n• RDS OS patching is done by AWS.",
    "service": "Shared responsibility model",
    "source": "T2-Q161"
  },
  {
    "id": 403,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "The AWS Cost Management tools give users the ability to do which of the following?",
    "options": [
      "Terminate all AWS resources automatically if budget thresholds are exceeded.",
      "Break down AWS costs by day, service, and linked AWS account.",
      "Create budgets and receive notifications if current of forecasted usage exceeds the budgets.",
      "Switch automatically to Reserved Instances or Spot Instances, whichever is most cost-effective.",
      "Move data stored in Amazon S3 to a more cost-effective storage class."
    ],
    "answer": [
      1,
      2
    ],
    "explanation": "Cost Explorer breaks costs down by day, service, linked account and more. AWS Budgets sends alerts when actual or forecasted costs go over a threshold.\n\nWhy the others are wrong:\n• The cost tools do not terminate all resources automatically (Budgets actions are limited and you configure them yourself).\n• Nothing switches you to Reserved or Spot Instances automatically.\n• Changing storage class is done with S3 Lifecycle or Intelligent-Tiering, not the cost management tools.",
    "service": "AWS Cost Explorer / AWS Budgets",
    "source": "T2-Q162"
  },
  {
    "id": 404,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the AWS shared responsibility model, the security and patching of the guest operating system is the responsibility of:",
    "options": [
      "AWS Support",
      "the customer",
      "AWS Systems Manager",
      "AWS Con g"
    ],
    "answer": [
      1
    ],
    "explanation": "The customer secures and patches the guest OS on services like EC2.\n\nWhy the others are wrong:\n• AWS Support does not patch customer operating systems.\n• Systems Manager is a tool that can help, but the customer is responsible.\n• AWS Config is a configuration tracking service.",
    "service": "Shared responsibility model",
    "source": "T2-Q163"
  },
  {
    "id": 405,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service makes it easy to create and manage AWS users and groups, and provide them with secure access to AWS resources at no charge?",
    "options": [
      "AWS Direct Connect",
      "Amazon Connect",
      "AWS Identity and Access Management (IAM)",
      "AWS Firewall Manager"
    ],
    "answer": [
      2
    ],
    "explanation": "IAM creates and manages users, groups, roles and permissions, and it is free of charge.\n\nWhy the others are wrong:\n• Direct Connect is network connectivity.\n• Amazon Connect is a contact center service.\n• Firewall Manager manages firewall rules centrally.",
    "service": "AWS IAM",
    "source": "T2-Q164"
  },
  {
    "id": 406,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service provides on-demand of AWS security and compliance documentation?",
    "options": [
      "AWS Directory Service",
      "AWS Artifact",
      "AWS Trusted Advisor",
      "Amazon Inspector"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Artifact is a self-service portal for on-demand access to AWS compliance reports (SOC, PCI, ISO) and agreements.\n\nWhy the others are wrong:\n• Directory Service provides managed Active Directory.\n• Trusted Advisor gives best-practice checks.\n• Inspector scans for vulnerabilities.",
    "service": "AWS Artifact",
    "source": "T2-Q165"
  },
  {
    "id": 407,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service can be used to turn text into life-like speech?",
    "options": [
      "Amazon Polly",
      "Amazon Transcribe",
      "Amazon Rekognition",
      "Amazon Lex"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Polly converts text into lifelike speech.\n\nWhy the others are wrong:\n• Transcribe does the reverse, turning speech into text.\n• Rekognition analyzes images and video.\n• Lex builds conversational chatbots.",
    "service": "Amazon Polly",
    "source": "T2-Q166"
  },
  {
    "id": 408,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is one of the core principles to follow when designing a highly available application in the AWS Cloud?",
    "options": [
      "Design using a serverless architecture",
      "Assume that all components within an application can fail",
      "Design AWS Auto Scaling into every application",
      "Design all components using open-source code"
    ],
    "answer": [
      1
    ],
    "explanation": "A key principle of highly available design is to assume everything fails and build redundancy and automatic recovery.\n\nWhy the others are wrong:\n• Serverless can help but is not required for HA.\n• Auto Scaling is useful but not required in every application.\n• Open-source code has nothing to do with availability.",
    "service": "Design for failure",
    "source": "T2-Q167"
  },
  {
    "id": 409,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A user needs to generate a report that outlines the status of key security checks in an AWS account. The report must include: ✑ The status of Amazon S3 bucket permissions. ✑ Whether multi-factor authentication is enabled for the AWS account root user. ✑ If any security groups are configured to allow unrestricted access. Where can all this information be found in one location?",
    "options": [
      "Amazon QuickSight dashboard",
      "AWS CloudTrail trails",
      "AWS Trusted Advisor report",
      "IAM credential report"
    ],
    "answer": [
      2
    ],
    "explanation": "Trusted Advisor security checks include S3 bucket permissions, root account MFA and security groups with unrestricted access, all in one report.\n\nWhy the others are wrong:\n• QuickSight visualizes data but does not run security checks.\n• CloudTrail logs API calls.\n• The IAM credential report covers user credentials only, not S3 or security groups.",
    "service": "AWS Trusted Advisor",
    "source": "T2-Q168"
  },
  {
    "id": 410,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which Amazon EC2 pricing model should be used to comply with per-core software license requirements?",
    "options": [
      "Dedicated Hosts",
      "On-Demand Instances",
      "Spot Instances",
      "Reserved Instances"
    ],
    "answer": [
      0
    ],
    "explanation": "Dedicated Hosts give visibility into physical sockets and cores, so you can bring your own per-socket or per-core licenses.\n\nWhy the others are wrong:\n• On-Demand runs on shared hardware with no core visibility.\n• Spot also gives no visibility into the physical host.\n• Reserved Instances are a billing discount and do not provide host visibility.",
    "service": "EC2 Dedicated Hosts",
    "source": "T2-Q169"
  },
  {
    "id": 411,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the AWS global infrastructure is used to cache copies of content for faster delivery to users across the globe?",
    "options": [
      "AWS Regions",
      "Availability Zones",
      "Edge locations",
      "Data centers"
    ],
    "answer": [
      2
    ],
    "explanation": "Edge locations (used by CloudFront) cache content close to users worldwide.\n\nWhy the others are wrong:\n• Regions host full services, not caches.\n• Availability Zones are data center groups inside a Region.\n• 'Data centers' is generic; caching for delivery happens at edge locations.",
    "service": "Edge locations",
    "source": "T2-Q170"
  },
  {
    "id": 412,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Using AWS Con g to record, audit, and evaluate changes to AWS resources to enable traceability is an example of which AWS Well-Architected Framework pillar?",
    "options": [
      "Security",
      "Operational excellence",
      "Performance e ciency",
      "Cost optimization"
    ],
    "answer": [
      0
    ],
    "explanation": "'Enable traceability', which means monitoring, alerting and auditing changes, is a design principle of the Security pillar, so AWS Config used this way maps to Security. This is debated, since Operational Excellence also covers change tracking, but Security is the usual answer.\n\nWhy the others are wrong:\n• Operational excellence is the other candidate, but traceability is listed under Security.\n• Performance efficiency is about using resources efficiently.\n• Cost optimization is about spending.",
    "service": "AWS Well-Architected Framework (Security)",
    "source": "T2-Q171"
  },
  {
    "id": 413,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A user needs to quickly deploy a non-relational database on AWS. The user does not want to manage the underlying hardware or the database software. Which AWS service can be used to accomplish this?",
    "options": [
      "Amazon RDS",
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon Redshift"
    ],
    "answer": [
      1
    ],
    "explanation": "DynamoDB is a fully managed, serverless NoSQL (non-relational) database with no hardware or software to manage.\n\nWhy the others are wrong:\n• RDS is relational.\n• Aurora is relational.\n• Redshift is a relational data warehouse.",
    "service": "Amazon DynamoDB",
    "source": "T2-Q172"
  },
  {
    "id": 414,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A Cloud Practitioner is developing a disaster recovery plan and intends to replicate data between multiple geographic areas. Which of the following meets these requirements?",
    "options": [
      "AWS Accounts",
      "AWS Regions",
      "Availability Zones",
      "Edge locations"
    ],
    "answer": [
      1
    ],
    "explanation": "Regions are separate geographic areas, so replicating between Regions is how you get geographic separation for disaster recovery.\n\nWhy the others are wrong:\n• Accounts are a billing and security boundary, not geography.\n• Availability Zones sit inside a single Region.\n• Edge locations cache content; they are not for data replication.",
    "service": "AWS Regions",
    "source": "T2-Q173"
  },
  {
    "id": 415,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which features and benefits does the AWS Organizations service provide?",
    "options": [
      "Establishing real-time communications between members of an internal team",
      "Facilitating the use of NoSQL databases",
      "Providing automated security checks",
      "Implementing consolidated billing",
      "Enforcing the governance of AWS accounts"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "AWS Organizations gives consolidated billing across accounts and central governance through policies such as SCPs.\n\nWhy the others are wrong:\n• Team communication is not an Organizations feature (that would be something like Amazon Chime).\n• Organizations has nothing to do with NoSQL databases.\n• Automated security checks come from Trusted Advisor, Security Hub and similar services.",
    "service": "AWS Organizations",
    "source": "T2-Q174"
  },
  {
    "id": 416,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is used to automate configuration management using Chef and Puppet?",
    "options": [
      "AWS Con g",
      "AWS OpsWorks",
      "AWS CloudFormation",
      "AWS Systems Manager"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS OpsWorks offered managed Chef and Puppet instances for configuration management. Note that OpsWorks has since reached end of life (2024), and AWS now points users to Systems Manager.\n\nWhy the others are wrong:\n• AWS Config tracks resource configuration; it does not run Chef or Puppet.\n• CloudFormation provisions infrastructure from templates, not with Chef or Puppet.\n• Systems Manager is today's alternative, but it was not the Chef/Puppet service this question means.",
    "service": "AWS OpsWorks",
    "source": "T2-Q175"
  },
  {
    "id": 417,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which tool is best suited for combining the billing of AWS accounts that were previously independent from one another?",
    "options": [
      "Detailed billing report",
      "Consolidated billing",
      "AWS Cost and Usage report",
      "Cost allocation report"
    ],
    "answer": [
      1
    ],
    "explanation": "Consolidated billing (through AWS Organizations) combines the bills of several accounts into one payment.\n\nWhy the others are wrong:\n• The detailed billing report (now legacy) is only a report.\n• The Cost and Usage Report is for analysis, not for combining bills.\n• Cost allocation reports attribute costs; they do not combine accounts.",
    "service": "Consolidated billing",
    "source": "T2-Q176"
  },
  {
    "id": 418,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "The AWS Total Cost of Ownership (TCO) Calculator is used to:",
    "options": [
      "receive reports that break down AWS Cloud compute costs by duration, resource, or tags",
      "estimate savings when comparing the AWS Cloud to an on-premises environment",
      "estimate a monthly bill for the AWS Cloud resources that will be used",
      "enable billing alerts to monitor actual AWS costs compared to estimated costs"
    ],
    "answer": [
      1
    ],
    "explanation": "The TCO Calculator estimated how much you could save by moving from on-premises to AWS. It has since been retired; AWS now points to the Pricing Calculator and Migration Evaluator.\n\nWhy the others are wrong:\n• Breaking down costs by resource or tag is Cost Explorer.\n• Estimating a monthly bill was the Simple Monthly Calculator (now the Pricing Calculator).\n• Billing alerts come from CloudWatch or Budgets.",
    "service": "TCO Calculator",
    "source": "T2-Q177"
  },
  {
    "id": 419,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services can be used to provide network connectivity between an on-premises network and a VPC?",
    "options": [
      "Amazon Route 53",
      "AWS Direct Connect",
      "AWS Data Pipeline",
      "AWS VPN",
      "Amazon Connect"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "Direct Connect gives a dedicated private link and Site-to-Site VPN gives an encrypted tunnel over the internet. Both connect on-premises networks to a VPC.\n\nWhy the others are wrong:\n• Route 53 is DNS.\n• Data Pipeline orchestrates data workflows.\n• Amazon Connect is a contact center service.",
    "service": "AWS Direct Connect / AWS VPN",
    "source": "T2-Q178"
  },
  {
    "id": 420,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the AWS shared responsibility model, which of the following are customer responsibilities?",
    "options": [
      "Setting up server-side encryption on an Amazon S3 bucket",
      "Amazon RDS instance patching",
      "Network and firewall con gurations",
      "Physical security of data center facilities",
      "Compute capacity availability"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Customers configure data protection, such as S3 server-side encryption, and their own network and firewall settings (security groups, NACLs).\n\nWhy the others are wrong:\n• RDS patching is done by AWS.\n• Physical data center security is AWS's job.\n• Making compute capacity available is AWS's job.",
    "service": "Shared responsibility model",
    "source": "T2-Q179"
  },
  {
    "id": 421,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What is the MINIMUM AWS Support plan level that will provide users with access to the AWS Support API?",
    "options": [
      "Developer",
      "Enterprise",
      "Business",
      "Basic"
    ],
    "answer": [
      2
    ],
    "explanation": "The AWS Support API is available from the Business plan upward (Business, Enterprise On-Ramp, Enterprise).\n\nWhy the others are wrong:\n• Developer does not include the Support API.\n• Enterprise includes it but is not the minimum.\n• Basic does not include it.",
    "service": "AWS Support plans",
    "source": "T2-Q180"
  },
  {
    "id": 422,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company has deployed several relational databases on Amazon EC2 instances. Every month, the database software vendor releases new security patches that need to be applied to the databases. What is the MOST efficient way to apply the security patches?",
    "options": [
      "Connect to each database instance on a monthly basis, and download and apply the necessary security patches from the vendor.",
      "Enable automatic patching for the instances using the Amazon RDS console.",
      "In AWS Con g, configure a rule for the instances and the required patch level.",
      "Use AWS Systems Manager to automate database patching according to a schedule."
    ],
    "answer": [
      3
    ],
    "explanation": "Systems Manager (Patch Manager, Automation, Maintenance Windows) can patch EC2-hosted software on a schedule, so it is the most efficient choice.\n\nWhy the others are wrong:\n• Patching each instance by hand is slow and error-prone.\n• RDS automatic patching applies only to RDS, not databases you run on EC2.\n• AWS Config can check compliance but cannot apply patches.",
    "service": "AWS Systems Manager",
    "source": "T2-Q181"
  },
  {
    "id": 423,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company wants to use Amazon Elastic Compute Cloud (Amazon EC2) to deploy a global commercial application. The deployment solution should be built with the highest redundancy and fault tolerance. Based on this situation, the Amazon EC2 instances should be deployed:",
    "options": [
      "in a single Availability Zone in one AWS Region",
      "with multiple Elastic Network Interfaces belonging to different subnets",
      "across multiple Availability Zones in one AWS Region",
      "across multiple Availability Zones in two AWS Regions"
    ],
    "answer": [
      3
    ],
    "explanation": "Spreading instances across several AZs in more than one Region protects against both AZ and Region failures, which gives the highest redundancy.\n\nWhy the others are wrong:\n• A single AZ is a single point of failure.\n• Several ENIs on one instance add no redundancy.\n• Multi-AZ in one Region is good, but it is still exposed to a Region-wide outage.",
    "service": "High availability",
    "source": "T2-Q182"
  },
  {
    "id": 424,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company has an application with users in both Australia and Brazil. All the company infrastructure is currently provisioned in the Asia Pacific (Sydney) Region in Australia, and Brazilian users are experiencing high latency. What should the company do to reduce latency?",
    "options": [
      "Implement AWS Direct Connect for users in Brazil",
      "Provision resources in the South America (SÃ£o Paulo) Region in Brazil",
      "Use AWS Transit Gateway to quickly route users from Brazil to the application",
      "Launch additional Amazon EC2 instances in Sydney to handle the demand"
    ],
    "answer": [
      1
    ],
    "explanation": "Running resources in the South America (Sao Paulo) Region puts the application close to Brazilian users and cuts latency.\n\nWhy the others are wrong:\n• Direct Connect is for a company's own network, not public users.\n• Transit Gateway connects networks; it does not move the application closer to users.\n• More instances in Sydney add capacity but do not reduce distance.",
    "service": "AWS Regions",
    "source": "T2-Q183"
  },
  {
    "id": 425,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "An Amazon EC2 instance runs only when needed yet must remain active for the duration of the process. What is the most appropriate purchasing option?",
    "options": [
      "Dedicated Instances",
      "Spot Instances",
      "On-Demand Instances",
      "Reserved Instances"
    ],
    "answer": [
      2
    ],
    "explanation": "On-Demand suits workloads that run only when needed and must not be interrupted. You pay only while the instance runs, with no commitment.\n\nWhy the others are wrong:\n• Dedicated Instances are about hardware isolation and cost more.\n• Spot Instances can be interrupted, which breaks the requirement.\n• Reserved Instances need a 1- or 3-year commitment, which is wasteful for occasional use.",
    "service": "On-Demand Instances",
    "source": "T2-Q184"
  },
  {
    "id": 426,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS dashboard displays relevant and timely information to help users manage events in progress, and provides proactive notifications to help plan for scheduled activities?",
    "options": [
      "AWS Service Health Dashboard",
      "AWS Personal Health Dashboard",
      "AWS Trusted Advisor dashboard",
      "Amazon CloudWatch dashboard"
    ],
    "answer": [
      1
    ],
    "explanation": "The Personal Health Dashboard showed events that affect your own account and sent proactive notices about scheduled changes. It is now part of the AWS Health Dashboard (Your account health view).\n\nWhy the others are wrong:\n• The Service Health Dashboard showed general public status, not account-specific events.\n• Trusted Advisor gives best-practice checks.\n• CloudWatch dashboards show metrics you choose, not AWS events.",
    "service": "AWS Health Dashboard",
    "source": "T2-Q185"
  },
  {
    "id": 427,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS hybrid storage service enables a user's on-premises applications to seamlessly use AWS Cloud storage?",
    "options": [
      "AWS Backup",
      "Amazon Connect",
      "AWS Direct Connect",
      "AWS Storage Gateway"
    ],
    "answer": [
      3
    ],
    "explanation": "Storage Gateway is a hybrid service that lets on-premises applications use AWS storage through file, volume and tape interfaces.\n\nWhy the others are wrong:\n• AWS Backup centralizes backups.\n• Amazon Connect is a contact center.\n• Direct Connect is a network link, not storage.",
    "service": "AWS Storage Gateway",
    "source": "T2-Q186"
  },
  {
    "id": 428,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following acts as a virtual firewall at the Amazon EC2 instance level to control traffic for one or more instances?",
    "options": [
      "Access keys",
      "Virtual private gateways",
      "Security groups",
      "Access Control Lists (ACL)"
    ],
    "answer": [
      2
    ],
    "explanation": "Security groups are stateful virtual firewalls at the instance (ENI) level.\n\nWhy the others are wrong:\n• Access keys are credentials.\n• Virtual private gateways are the AWS end of a VPN connection.\n• Network ACLs work at the subnet level, not the instance level.",
    "service": "Security groups",
    "source": "T2-Q187"
  },
  {
    "id": 429,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "What is the most efficient way to establish network connectivity from on-premises to multiple VPCs in different AWS Regions?",
    "options": [
      "Use AWS Direct Connect",
      "Use AWS VPN",
      "Use AWS Client VPN",
      "Use an AWS Transit Gateway"
    ],
    "answer": [
      3
    ],
    "explanation": "Transit Gateway acts as a central hub: you attach one on-premises connection (VPN or Direct Connect) and reach many VPCs, with inter-Region peering for VPCs in other Regions. This is somewhat debated, because Direct Connect with a Direct Connect gateway can also reach VPCs in several Regions, but Transit Gateway is the usual answer.\n\nWhy the others are wrong:\n• Direct Connect alone needs extra pieces to reach many VPCs efficiently.\n• Separate VPNs to each VPC do not scale well.\n• Client VPN is for individual users, not site-to-site connections.",
    "service": "AWS Transit Gateway",
    "source": "T2-Q188"
  },
  {
    "id": 430,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS Support plan provides access to architectural and operational reviews, as well as 24/7 access to Senior Cloud Support Engineers through email, online chat, and phone?",
    "options": [
      "Basic",
      "Business",
      "Developer",
      "Enterprise"
    ],
    "answer": [
      3
    ],
    "explanation": "Enterprise Support includes architectural and operational reviews (through a Technical Account Manager) and 24/7 phone, chat and email access to senior cloud support engineers.\n\nWhy the others are wrong:\n• Basic has no technical support.\n• Business has 24/7 support but no TAM-led architectural and operational reviews.\n• Developer offers business-hours email only.",
    "service": "AWS Support plans",
    "source": "T2-Q189"
  },
  {
    "id": 431,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service or feature helps restrict the AWS services, resources, and individual API actions the users and roles in each member account can access?",
    "options": [
      "Amazon Cognito",
      "AWS Organizations",
      "AWS Shield",
      "AWS Firewall Manager"
    ],
    "answer": [
      1
    ],
    "explanation": "Service control policies in AWS Organizations limit which services, resources and API actions the users and roles in member accounts can use.\n\nWhy the others are wrong:\n• Cognito handles authentication for application users.\n• Shield protects against DDoS.\n• Firewall Manager manages firewall rules, not API permissions.",
    "service": "AWS Organizations (SCPs)",
    "source": "T2-Q190"
  },
  {
    "id": 432,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What is the best resource for a user to find compliance-related information and reports about AWS?",
    "options": [
      "AWS Artifact",
      "AWS Marketplace",
      "Amazon Inspector",
      "AWS Support"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Artifact is the place to get AWS compliance reports and agreements.\n\nWhy the others are wrong:\n• Marketplace sells third-party software.\n• Inspector scans workloads for vulnerabilities.\n• AWS Support helps with cases but is not the compliance report portal.",
    "service": "AWS Artifact",
    "source": "T2-Q191"
  },
  {
    "id": 433,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon S3 storage class is optimized to provide access to data with lower resiliency requirements, but rapid access when needed such as duplicate backups?",
    "options": [
      "Amazon S3 Standard",
      "Amazon S3 Glacier Deep Archive",
      "Amazon S3 One Zone-Infrequent Access",
      "Amazon S3 Glacier"
    ],
    "answer": [
      2
    ],
    "explanation": "S3 One Zone-Infrequent Access keeps data in a single AZ (lower resilience, lower cost) and still returns it in milliseconds. That makes it a good fit for re-creatable data such as duplicate backups.\n\nWhy the others are wrong:\n• S3 Standard is multi-AZ and costs more than this case needs.\n• Glacier Deep Archive takes hours to retrieve.\n• Glacier (Flexible Retrieval) is not rapid access.",
    "service": "S3 One Zone-IA",
    "source": "T2-Q192"
  },
  {
    "id": 434,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "What is an Availability Zone in AWS?",
    "options": [
      "One or more physical data centers",
      "A completely isolated geographic location",
      "One or more edge locations based around the world",
      "A data center location with a single source of power and networking"
    ],
    "answer": [
      0
    ],
    "explanation": "An Availability Zone is one or more discrete data centers with redundant power, networking and connectivity inside a Region.\n\nWhy the others are wrong:\n• A completely isolated geographic location describes a Region.\n• Edge locations are separate from AZs.\n• AZs have redundant, not single, power and networking.",
    "service": "Availability Zones",
    "source": "T2-Q193"
  },
  {
    "id": 435,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which AWS services can be used as infrastructure automation tools?",
    "options": [
      "AWS CloudFormation",
      "Amazon CloudFront",
      "AWS Batch",
      "AWS OpsWorks",
      "Amazon QuickSight"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "CloudFormation automates infrastructure provisioning as code, and OpsWorks automated configuration with Chef and Puppet (OpsWorks is now end of life).\n\nWhy the others are wrong:\n• CloudFront is a CDN.\n• AWS Batch runs batch computing jobs.\n• QuickSight is a BI service.",
    "service": "AWS CloudFormation / AWS OpsWorks",
    "source": "T2-Q194"
  },
  {
    "id": 436,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service enables users to create copies of resources across AWS Regions?",
    "options": [
      "Amazon ElastiCache",
      "AWS CloudFormation",
      "AWS CloudTrail",
      "AWS Systems Manager"
    ],
    "answer": [
      1
    ],
    "explanation": "CloudFormation templates (and StackSets) can deploy the same resources again in several Regions and accounts.\n\nWhy the others are wrong:\n• ElastiCache is an in-memory cache.\n• CloudTrail logs API activity.\n• Systems Manager manages operations, not copies of whole stacks.",
    "service": "AWS CloudFormation",
    "source": "T2-Q195"
  },
  {
    "id": 437,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A user would like to encrypt data that is received, stored, and managed by AWS CloudTrail. Which AWS service will provide this capability?",
    "options": [
      "AWS Secrets Manager",
      "AWS Systems Manager",
      "AWS Key Management Service (AWS KMS)",
      "AWS Certificate Manager"
    ],
    "answer": [
      2
    ],
    "explanation": "CloudTrail log files can be encrypted with SSE-KMS using an AWS KMS key.\n\nWhy the others are wrong:\n• Secrets Manager stores secrets, not log encryption keys.\n• Systems Manager is for operations management.\n• Certificate Manager handles TLS certificates, not data-at-rest encryption.",
    "service": "AWS KMS",
    "source": "T2-Q196"
  },
  {
    "id": 438,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS Cloud benefit eliminates the need for users to try estimating future infrastructure usage?",
    "options": [
      "Easy and fast deployment of applications in multiple Regions around the world",
      "Security of the AWS Cloud",
      "Elasticity of the AWS Cloud",
      "Lower variable costs due to massive economies of scale"
    ],
    "answer": [
      2
    ],
    "explanation": "Elasticity removes the need to guess capacity, because resources scale up and down with actual demand.\n\nWhy the others are wrong:\n• Global deployment is about reach, not capacity guessing.\n• Security does not remove the need for estimates.\n• Economies of scale lower prices but do not remove forecasting.",
    "service": "Elasticity",
    "source": "T2-Q197"
  },
  {
    "id": 439,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "What credential components are required to gain programmatic access to an AWS account?",
    "options": [
      "An access key ID",
      "A primary key",
      "A secret access key",
      "A user ID",
      "A secondary key"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Programmatic access (CLI, SDK, API) uses an access key, made up of an access key ID and a secret access key.\n\nWhy the others are wrong:\n• A 'primary key' is not an AWS credential.\n• A user ID is not used to sign API requests.\n• A 'secondary key' is not an AWS credential.",
    "service": "Access keys",
    "source": "T2-Q198"
  },
  {
    "id": 440,
    "domain": "Cloud Technology and Services",
    "type": "multiple",
    "question": "Which of the following are AWS compute services?",
    "options": [
      "Amazon Lightsail",
      "AWS Systems Manager",
      "AWS CloudFormation",
      "AWS Batch",
      "Amazon Inspector"
    ],
    "answer": [
      0,
      3
    ],
    "explanation": "Lightsail provides virtual servers, and AWS Batch runs batch computing jobs. Both are in the compute category.\n\nWhy the others are wrong:\n• Systems Manager is a management tool.\n• CloudFormation is infrastructure as code (management).\n• Inspector is a security service.",
    "service": "Compute services",
    "source": "T2-Q199"
  },
  {
    "id": 441,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "How can a company separate costs for network traffic, Amazon EC2, Amazon S3, and other AWS services by department?",
    "options": [
      "Add department-specific tags to each resource",
      "Create a separate VPC for each department",
      "Create a separate AWS account for each department",
      "Use AWS Organizations"
    ],
    "answer": [
      0
    ],
    "explanation": "Department tags on each resource, turned on as cost allocation tags, let you split costs for EC2, S3, data transfer and other services by department. This is debated because separate accounts also work, but tagging is the usual answer and the least disruptive.\n\nWhy the others are wrong:\n• Separate VPCs do not separate billing.\n• Separate accounts would also work, but that means restructuring rather than simply attributing costs.\n• Organizations alone does not split costs by department without accounts or tags.",
    "service": "Cost allocation tags",
    "source": "T2-Q200"
  },
  {
    "id": 442,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "What is a benefit of consolidated billing for AWS accounts?",
    "options": [
      "Access to AWS Personal Health Dashboard",
      "Combined usage volume discounts",
      "Improved account security",
      "Centralized AWS IAM"
    ],
    "answer": [
      1
    ],
    "explanation": "Consolidated billing combines usage across accounts, so tiered volume discounts and Reserved Instance or Savings Plans benefits apply to the whole organization.\n\nWhy the others are wrong:\n• The Health Dashboard is available to every account.\n• Consolidated billing is not a security feature.\n• IAM is per account; consolidated billing does not centralize it.",
    "service": "Consolidated billing",
    "source": "T2-Q201"
  },
  {
    "id": 443,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service will allow a user to set custom cost and usage limits, and will alert when the thresholds are exceeded?",
    "options": [
      "AWS Organizations",
      "AWS Budgets",
      "Cost Explorer",
      "AWS Trusted Advisor"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Budgets lets you set custom cost and usage budgets and sends alerts when actual or forecasted values cross your thresholds.\n\nWhy the others are wrong:\n• Organizations manages accounts.\n• Cost Explorer analyzes and forecasts but is not the main threshold-alert tool.\n• Trusted Advisor gives recommendations.",
    "service": "AWS Budgets",
    "source": "T2-Q202"
  },
  {
    "id": 444,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service provides the ability to detect inadvertent data leaks of personally identifiable information (PII) and user credential data?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Shield"
    ],
    "answer": [
      2
    ],
    "explanation": "Macie uses machine learning to find and protect sensitive data such as PII and credentials in S3, and it alerts you to possible exposure.\n\nWhy the others are wrong:\n• GuardDuty detects threats from logs, not PII in data.\n• Inspector scans workloads for vulnerabilities.\n• Shield protects against DDoS.",
    "service": "Amazon Macie",
    "source": "T2-Q203"
  },
  {
    "id": 445,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which tool can be used to monitor AWS service limits?",
    "options": [
      "AWS Total Cost of Ownership (TCO) Calculator",
      "AWS Trusted Advisor",
      "AWS Personal Health Dashboard",
      "AWS Cost and Usage report"
    ],
    "answer": [
      1
    ],
    "explanation": "Trusted Advisor's service limits checks warn when usage nears service quotas. Service Quotas is the dedicated service for this today.\n\nWhy the others are wrong:\n• The TCO Calculator compared costs (and is now retired).\n• The Health Dashboard reports AWS events.\n• The Cost and Usage Report covers billing data.",
    "service": "AWS Trusted Advisor",
    "source": "T2-Q204"
  },
  {
    "id": 446,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company has distributed its workload on both the AWS Cloud and some on-premises servers. What type of architecture is this?",
    "options": [
      "Virtual private network",
      "Virtual private cloud",
      "Hybrid cloud",
      "Private cloud"
    ],
    "answer": [
      2
    ],
    "explanation": "Running workloads across both AWS and on-premises servers is a hybrid cloud deployment.\n\nWhy the others are wrong:\n• A VPN is a connection type, not an architecture.\n• A VPC is an isolated network inside AWS.\n• A private cloud is on-premises only.",
    "service": "Hybrid cloud",
    "source": "T2-Q205"
  },
  {
    "id": 447,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which of the following describes a security best practice that can be implemented using AWS IAM?",
    "options": [
      "Disable AWS Management Console access for all users",
      "Generate secret keys for every IAM user",
      "Grant permissions to users who are required to perform a given task only",
      "Store AWS credentials within Amazon EC2 instances"
    ],
    "answer": [
      2
    ],
    "explanation": "Granting only the permissions needed for a task is the least privilege best practice in IAM.\n\nWhy the others are wrong:\n• Turning off console access for everyone is impractical and not a best practice.\n• Access keys should be created only when needed.\n• Credentials should not be stored on instances; use IAM roles.",
    "service": "Least privilege",
    "source": "T2-Q206"
  },
  {
    "id": 448,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "What can be used to automate and manage secure, well-architected, multi-account AWS environments?",
    "options": [
      "AWS shared responsibility model",
      "AWS Control Tower",
      "AWS Security Hub",
      "AWS Well-Architected Tool"
    ],
    "answer": [
      1
    ],
    "explanation": "Control Tower sets up and governs a secure, well-architected multi-account environment (landing zone) with guardrails.\n\nWhy the others are wrong:\n• The shared responsibility model is a concept, not a tool.\n• Security Hub gathers security findings.\n• The Well-Architected Tool reviews individual workloads.",
    "service": "AWS Control Tower",
    "source": "T2-Q207"
  },
  {
    "id": 449,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service or feature allows a user to easily scale connectivity among thousands of VPCs?",
    "options": [
      "VPC peering",
      "AWS Transit Gateway",
      "AWS Direct Connect",
      "AWS Global Accelerator"
    ],
    "answer": [
      1
    ],
    "explanation": "Transit Gateway is a hub that scales to thousands of VPC attachments without a full mesh of peering connections.\n\nWhy the others are wrong:\n• VPC peering is one-to-one and becomes hard to manage at scale.\n• Direct Connect links on-premises to AWS.\n• Global Accelerator improves application traffic routing for users.",
    "service": "AWS Transit Gateway",
    "source": "T2-Q208"
  },
  {
    "id": 450,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company needs protection from expanded distributed denial of service (DDoS) attacks on its website and assistance from AWS experts during such events. Which AWS managed service will meet these requirements?",
    "options": [
      "AWS Shield Advanced",
      "AWS Firewall Manager",
      "AWS WAF",
      "Amazon GuardDuty"
    ],
    "answer": [
      0
    ],
    "explanation": "Shield Advanced adds stronger DDoS protection and 24/7 access to the AWS Shield Response Team (SRT) during attacks.\n\nWhy the others are wrong:\n• Firewall Manager manages rules centrally but does not provide DDoS experts.\n• AWS WAF filters layer 7 requests but has no expert response team.\n• GuardDuty detects threats; it is not DDoS protection.",
    "service": "AWS Shield Advanced",
    "source": "T2-Q209"
  },
  {
    "id": 451,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company's application has flexible start and end times. Which Amazon EC2 pricing model will be the MOST cost-effective?",
    "options": [
      "On-Demand Instances",
      "Spot Instances",
      "Reserved Instances",
      "Dedicated Hosts"
    ],
    "answer": [
      1
    ],
    "explanation": "Workloads with flexible start and end times can tolerate interruption, so Spot Instances (up to about 90% off) are the cheapest option.\n\nWhy the others are wrong:\n• On-Demand costs more than Spot.\n• Reserved needs a commitment and suits steady workloads.\n• Dedicated Hosts are the most expensive.",
    "service": "Spot Instances",
    "source": "T2-Q210"
  },
  {
    "id": 452,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Under the AWS shared responsibility model, what are the customer's responsibilities?",
    "options": [
      "Physical and environmental security",
      "Physical network devices including firewalls",
      "Storage device decommissioning",
      "Security of data in transit",
      "Data integrity authentication"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "Customers protect their data, which includes encrypting data in transit and authenticating data integrity.\n\nWhy the others are wrong:\n• Physical and environmental security is AWS's job.\n• Physical network devices are AWS's job.\n• Decommissioning storage devices is AWS's job.",
    "service": "Shared responsibility model",
    "source": "T2-Q211"
  },
  {
    "id": 453,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A cloud practitioner has a data analysis workload that is infrequently executed and can be interrupted without harm. To optimize for cost, which Amazon EC2 purchasing option should be used?",
    "options": [
      "On-Demand Instances",
      "Reserved Instances",
      "Spot Instances",
      "Dedicated Hosts"
    ],
    "answer": [
      2
    ],
    "explanation": "Occasional workloads that can be interrupted without harm are a good fit for Spot Instances, the cheapest option.\n\nWhy the others are wrong:\n• On-Demand is more expensive.\n• Reserved needs a long-term commitment.\n• Dedicated Hosts are the most expensive.",
    "service": "Spot Instances",
    "source": "T2-Q212"
  },
  {
    "id": 454,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS container service will help a user install, operate, and scale the cluster management infrastructure?",
    "options": [
      "Amazon Elastic Container Registry (Amazon ECR)",
      "AWS Elastic Beanstalk",
      "Amazon Elastic Container Service (Amazon ECS)",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon ECS is a managed container orchestration service. It removes the need to install, operate and scale your own cluster management infrastructure, which is what the question really means.\n\nWhy the others are wrong:\n• ECR is a container image registry.\n• Elastic Beanstalk is a PaaS for applications, not mainly cluster management.\n• EBS is block storage.",
    "service": "Amazon ECS",
    "source": "T2-Q213"
  },
  {
    "id": 455,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which perspective of the AWS Cloud Adoption Framework (AWS CAF) focuses on making sure that cloud investments speed up the company's digital transformation and business outcomes?",
    "options": [
      "Security",
      "Business",
      "Operations",
      "Platform"
    ],
    "answer": [
      1
    ],
    "explanation": "The Business perspective of AWS CAF helps make sure that cloud investments speed up digital transformation and business results. Stakeholders include the CEO, CFO, and COO.\n\nWhy the others are wrong:\n• Platform covers building an enterprise-grade, scalable hybrid cloud platform.\n• Operations covers making sure cloud services are delivered at the agreed service level.\n• Security covers confidentiality, integrity, and availability of data and workloads.",
    "service": "AWS Cloud Adoption Framework",
    "source": "X-Q1"
  },
  {
    "id": 456,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS Cloud Adoption Framework (AWS CAF) perspective includes capabilities for workforce transformation, organizational alignment, and change management?",
    "options": [
      "Business",
      "Governance",
      "Platform",
      "People"
    ],
    "answer": [
      3
    ],
    "explanation": "The People perspective is the bridge between technology and business. It covers culture, workforce transformation, organizational design, and change acceleration.\n\nWhy the others are wrong:\n• Governance covers program management, risk, and cloud financial management.\n• Platform covers the technical cloud platform and architecture.\n• Business covers strategy, product management, and business outcomes.",
    "service": "AWS Cloud Adoption Framework",
    "source": "X-Q2"
  },
  {
    "id": 457,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following are perspectives of the AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Reliability",
      "Sustainability",
      "Operations",
      "Governance",
      "Cost Optimization"
    ],
    "answer": [
      2,
      3
    ],
    "explanation": "AWS CAF has six perspectives: Business, People, Governance, Platform, Security, and Operations.\n\nWhy the others are wrong:\n• Sustainability is a pillar of the Well-Architected Framework, not a CAF perspective.\n• Reliability is a Well-Architected pillar.\n• Cost Optimization is a Well-Architected pillar.",
    "service": "AWS Cloud Adoption Framework",
    "source": "X-Q3"
  },
  {
    "id": 458,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "According to the AWS Cloud Adoption Framework, which phase of the cloud transformation journey involves expanding production pilots and demonstrating incremental business value?",
    "options": [
      "Launch",
      "Envision",
      "Align",
      "Scale"
    ],
    "answer": [
      0
    ],
    "explanation": "The four phases are Envision, Align, Launch, and Scale. In the Launch phase, the company delivers pilot initiatives in production and shows incremental business value.\n\nWhy the others are wrong:\n• Envision is about showing how the cloud will speed up business outcomes and finding opportunities.\n• Align is about finding capability gaps and building an action plan.\n• Scale is about expanding production pilots and business value to the desired scale.",
    "service": "AWS Cloud Adoption Framework",
    "source": "X-Q4"
  },
  {
    "id": 459,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which pillar of the AWS Well-Architected Framework focuses on reducing the environmental impact of running cloud workloads?",
    "options": [
      "Sustainability",
      "Performance Efficiency",
      "Operational Excellence",
      "Cost Optimization"
    ],
    "answer": [
      0
    ],
    "explanation": "The Sustainability pillar (added in 2021) focuses on reducing energy use and improving efficiency across all components of a workload, for example by maximizing utilization and using managed services.\n\nWhy the others are wrong:\n• Operational Excellence is about running and monitoring systems and improving processes.\n• Performance Efficiency is about using resources efficiently to meet requirements.\n• Cost Optimization is about avoiding unnecessary cost; it can help sustainability but is not focused on it.",
    "service": "AWS Well-Architected Framework (Sustainability)",
    "source": "X-Q5"
  },
  {
    "id": 460,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which design principle belongs to the Operational Excellence pillar of the AWS Well-Architected Framework?",
    "options": [
      "Use serverless architectures",
      "Make frequent, small, reversible changes",
      "Analyze and attribute expenditure",
      "Implement a strong identity foundation"
    ],
    "answer": [
      1
    ],
    "explanation": "Operational Excellence design principles include performing operations as code, making frequent, small, reversible changes, refining operations procedures often, anticipating failure, and learning from operational failures.\n\nWhy the others are wrong:\n• Using serverless architectures is a Performance Efficiency principle.\n• A strong identity foundation is a Security principle.\n• Analyzing and attributing expenditure is a Cost Optimization principle.",
    "service": "AWS Well-Architected Framework (Operational Excellence)",
    "source": "X-Q6"
  },
  {
    "id": 461,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which design principle belongs to the Performance Efficiency pillar of the AWS Well-Architected Framework?",
    "options": [
      "Adopt a consumption model",
      "Automatically recover from failure",
      "Apply security at all layers",
      "Go global in minutes"
    ],
    "answer": [
      3
    ],
    "explanation": "Performance Efficiency principles include democratizing advanced technologies, going global in minutes, using serverless architectures, experimenting more often, and considering mechanical sympathy.\n\nWhy the others are wrong:\n• Automatically recovering from failure is a Reliability principle.\n• Applying security at all layers is a Security principle.\n• Adopting a consumption model is a Cost Optimization principle.",
    "service": "AWS Well-Architected Framework (Performance Efficiency)",
    "source": "X-Q7"
  },
  {
    "id": 462,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company wants to review its workloads against AWS best practices and get a list of improvement items at no extra cost. Which AWS service should it use?",
    "options": [
      "AWS Well-Architected Tool",
      "AWS Config",
      "AWS Control Tower",
      "AWS Trusted Advisor"
    ],
    "answer": [
      0
    ],
    "explanation": "The AWS Well-Architected Tool is a free service in the console. You answer questions about a workload for each pillar, and it gives an improvement plan based on Well-Architected best practices.\n\nWhy the others are wrong:\n• Trusted Advisor checks resources automatically against best-practice checks; it does not run a workload review against the framework's questions.\n• AWS Config records and evaluates resource configurations against rules.\n• Control Tower sets up and governs a multi-account environment.",
    "service": "AWS Well-Architected Tool",
    "source": "X-Q8"
  },
  {
    "id": 463,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company is moving an application to AWS without changing it, to finish the migration quickly. Which migration strategy is this?",
    "options": [
      "Repurchase",
      "Replatform",
      "Refactor",
      "Rehost"
    ],
    "answer": [
      3
    ],
    "explanation": "Rehost, also called \"lift and shift\", moves an application to the cloud without changes. It is usually the fastest way to migrate.\n\nWhy the others are wrong:\n• Replatform (\"lift, tinker, and shift\") makes a few cloud optimizations, such as moving to a managed database.\n• Refactor (re-architect) changes the application to use cloud-native features.\n• Repurchase moves to a different product, often a SaaS one.",
    "service": "Migration strategies (7 Rs)",
    "source": "X-Q9"
  },
  {
    "id": 464,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company moves its self-managed MySQL database from an on-premises server to Amazon RDS for MySQL, without changing the application's core architecture. Which migration strategy is this?",
    "options": [
      "Refactor",
      "Retain",
      "Rehost",
      "Replatform"
    ],
    "answer": [
      3
    ],
    "explanation": "Replatform (\"lift, tinker, and shift\") makes a few cloud optimizations, such as moving to a managed database service, to get a benefit without changing the core architecture.\n\nWhy the others are wrong:\n• Rehost would move the database server as-is, for example onto EC2.\n• Retain means keeping the application where it is for now.\n• Refactor means re-architecting the application with cloud-native features.",
    "service": "Migration strategies (7 Rs)",
    "source": "X-Q10"
  },
  {
    "id": 465,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company decides to replace its on-premises customer relationship management (CRM) software with a software as a service (SaaS) CRM product. Which migration strategy is this?",
    "options": [
      "Relocate",
      "Rehost",
      "Retire",
      "Repurchase"
    ],
    "answer": [
      3
    ],
    "explanation": "Repurchase (\"drop and shop\") means moving to a different product, usually a SaaS product, and dropping the existing application.\n\nWhy the others are wrong:\n• Relocate moves infrastructure such as VMware workloads to the cloud without buying new hardware or changing applications.\n• Rehost moves the same application to the cloud unchanged.\n• Retire means turning off applications that are no longer needed.",
    "service": "Migration strategies (7 Rs)",
    "source": "X-Q11"
  },
  {
    "id": 466,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "During a migration assessment, a company finds several applications that nobody uses anymore. Which migration strategy applies to these applications?",
    "options": [
      "Retain",
      "Relocate",
      "Rehost",
      "Retire"
    ],
    "answer": [
      3
    ],
    "explanation": "Retire means decommissioning applications that are no longer useful. This lowers cost and reduces what has to be migrated and secured.\n\nWhy the others are wrong:\n• Retain keeps applications on premises, usually because they are not ready to move yet.\n• Rehost would migrate unused applications, which wastes money.\n• Relocate moves infrastructure, such as VMware workloads, without changes.",
    "service": "Migration strategies (7 Rs)",
    "source": "X-Q12"
  },
  {
    "id": 467,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "Which of the following are benefits of migrating to the AWS Cloud?",
    "options": [
      "Elimination of all security responsibilities",
      "Improved operational resilience",
      "Guaranteed lower costs for every workload",
      "Increased staff productivity",
      "Long-term contracts with fixed pricing"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "The AWS CAF lists the main business benefits of the cloud as lower business risk, better ESG performance, more revenue, and higher operational efficiency. These come from things like increased staff productivity and better operational resilience.\n\nWhy the others are wrong:\n• The customer still has security responsibilities under the shared responsibility model.\n• Costs depend on how the workload is designed and run; savings are likely but not guaranteed.\n• AWS is mainly pay-as-you-go with no long-term contract required.",
    "service": "Benefits of the cloud",
    "source": "X-Q13"
  },
  {
    "id": 468,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which cloud concept describes the ability to deploy an application in multiple AWS Regions around the world in minutes?",
    "options": [
      "Economies of scale",
      "High availability",
      "Global reach",
      "Elasticity"
    ],
    "answer": [
      2
    ],
    "explanation": "Going global in minutes is one of the six advantages of cloud computing. With AWS Regions worldwide, you can deploy close to your users with a few clicks, which lowers latency.\n\nWhy the others are wrong:\n• Elasticity is about matching capacity to demand.\n• Economies of scale is about AWS's lower variable costs passed on to customers.\n• High availability is about keeping a workload running despite failures.",
    "service": "Global reach",
    "source": "X-Q14"
  },
  {
    "id": 469,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A workload must keep running with no interruption even if components fail. Which term describes this?",
    "options": [
      "Scalability",
      "Agility",
      "Fault tolerance",
      "Elasticity"
    ],
    "answer": [
      2
    ],
    "explanation": "Fault tolerance means a system keeps working, with no interruption, when one or more of its components fail. It is usually built with redundant components, for example across Availability Zones.\n\nWhy the others are wrong:\n• Scalability is the ability to grow to meet larger demand.\n• Agility is the speed at which you can experiment and deliver.\n• Elasticity is automatically adding and removing capacity to match demand.",
    "service": "Fault tolerance",
    "source": "X-Q15"
  },
  {
    "id": 470,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which benefit of the AWS Cloud lets a company try new ideas quickly and cheaply, because resources can be started and stopped in minutes?",
    "options": [
      "Compliance",
      "Durability",
      "Agility",
      "Fault tolerance"
    ],
    "answer": [
      2
    ],
    "explanation": "Agility means you can get resources in minutes instead of weeks, so experimenting costs little. If an idea fails, you simply turn the resources off.\n\nWhy the others are wrong:\n• Durability is about not losing stored data.\n• Compliance is about meeting regulatory requirements.\n• Fault tolerance is about continuing to work despite failures.",
    "service": "Agility",
    "source": "X-Q16"
  },
  {
    "id": 471,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company uses Amazon EC2, but its developers spend too much time patching operating systems. Which change would best reduce this work?",
    "options": [
      "Buy Reserved Instances",
      "Add more Availability Zones",
      "Move to larger EC2 instance types",
      "Move the workloads to managed or serverless services such as AWS Lambda and Amazon RDS"
    ],
    "answer": [
      3
    ],
    "explanation": "With managed and serverless services, AWS handles OS patching and infrastructure. This shifts undifferentiated heavy lifting from the customer to AWS, so the team can focus on the application.\n\nWhy the others are wrong:\n• Larger instances still need OS patching.\n• Reserved Instances only change the price.\n• More Availability Zones improve availability but add instances to patch.",
    "service": "Managed services",
    "source": "X-Q17"
  },
  {
    "id": 472,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS service helps a company plan a migration by collecting data about its on-premises servers, such as usage and dependencies?",
    "options": [
      "AWS Snowcone",
      "AWS Application Discovery Service",
      "AWS DataSync",
      "Amazon Inspector"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Application Discovery Service collects usage, configuration, and dependency data from on-premises servers to help plan a migration. The data can be viewed in AWS Migration Hub.\n\nWhy the others are wrong:\n• DataSync moves data between storage systems; it does not discover servers.\n• Snowcone is a small edge device for moving data offline.\n• Inspector scans AWS workloads for vulnerabilities.",
    "service": "AWS Application Discovery Service",
    "source": "X-Q18"
  },
  {
    "id": 473,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which AWS service gives one place to track the progress of application migrations across several AWS and partner migration tools?",
    "options": [
      "AWS Systems Manager",
      "AWS Control Tower",
      "AWS Service Catalog",
      "AWS Migration Hub"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Migration Hub gives a single place to discover existing servers, plan migrations, and track each application's migration status across AWS and partner tools.\n\nWhy the others are wrong:\n• Control Tower sets up a governed multi-account environment.\n• Systems Manager manages and automates operations on resources.\n• Service Catalog lets companies offer approved IT products to users.",
    "service": "AWS Migration Hub",
    "source": "X-Q19"
  },
  {
    "id": 474,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company wants to move hundreds of physical and virtual servers to AWS with minimal downtime by continuously replicating them. Which AWS service should it use?",
    "options": [
      "AWS Transfer Family",
      "AWS Snowball Edge",
      "AWS Database Migration Service (AWS DMS)",
      "AWS Application Migration Service (AWS MGN)"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Application Migration Service (AWS MGN) is the main service for lift-and-shift migrations. It continuously replicates source servers to AWS and lets you cut over with minimal downtime.\n\nWhy the others are wrong:\n• AWS DMS migrates databases, not whole servers.\n• Snowball Edge moves large amounts of data offline; it does not replicate servers continuously.\n• Transfer Family provides SFTP, FTPS, and FTP access to S3 and EFS.",
    "service": "AWS Application Migration Service",
    "source": "X-Q20"
  },
  {
    "id": 475,
    "domain": "Cloud Concepts",
    "type": "multiple",
    "question": "A company wants to migrate an on-premises Oracle database to Amazon Aurora PostgreSQL. Which AWS tools should it use to convert the schema and move the data?",
    "options": [
      "AWS DataSync",
      "AWS Schema Conversion Tool (AWS SCT)",
      "Amazon Athena",
      "AWS Database Migration Service (AWS DMS)",
      "AWS Storage Gateway"
    ],
    "answer": [
      1,
      3
    ],
    "explanation": "For a heterogeneous migration (different database engines), AWS SCT (or DMS Schema Conversion) converts the schema and code, and AWS DMS moves the data, with ongoing replication if needed.\n\nWhy the others are wrong:\n• DataSync moves files and objects, not database records.\n• Storage Gateway connects on-premises applications to cloud storage.\n• Athena runs SQL queries on data in Amazon S3.",
    "service": "AWS DMS / AWS SCT",
    "source": "X-Q21"
  },
  {
    "id": 476,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company needs to transfer 60 TB of data to AWS from a remote site that has a slow, unreliable internet connection. Which is the MOST suitable option?",
    "options": [
      "AWS DataSync over the internet",
      "AWS Site-to-Site VPN",
      "Amazon S3 Transfer Acceleration",
      "AWS Snowball Edge Storage Optimized"
    ],
    "answer": [
      3
    ],
    "explanation": "Snowball Edge devices are shipped to the site, loaded with data, and shipped back to AWS. For tens of terabytes over a slow link, this is much faster than the network.\n\nWhy the others are wrong:\n• A VPN still sends the data over the slow internet link.\n• DataSync over a slow, unreliable connection would take a very long time.\n• Transfer Acceleration speeds up long-distance transfers but cannot fix a slow local link.",
    "service": "AWS Snow Family",
    "source": "X-Q22"
  },
  {
    "id": 477,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "A company wants to sync files continuously and automatically from an on-premises NFS file server to Amazon S3 over the network. Which service should it use?",
    "options": [
      "AWS Backup",
      "AWS DataSync",
      "AWS Snowball Edge",
      "Amazon Kinesis Data Streams"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS DataSync is an online data transfer service that automates and speeds up moving data between on-premises storage (NFS, SMB, HDFS) and AWS storage such as S3, EFS, and FSx.\n\nWhy the others are wrong:\n• Snowball Edge is an offline transfer device.\n• AWS Backup centrally manages backups; it is not a file sync service.\n• Kinesis Data Streams is for real-time streaming data, not file sync.",
    "service": "AWS DataSync",
    "source": "X-Q23"
  },
  {
    "id": 478,
    "domain": "Cloud Concepts",
    "type": "single",
    "question": "Which of the following is an advantage of a serverless architecture?",
    "options": [
      "No need to provision or manage servers, and you pay only for what you use",
      "Fixed monthly pricing regardless of use",
      "Applications must run continuously",
      "Full control over the operating system"
    ],
    "answer": [
      0
    ],
    "explanation": "Serverless services such as AWS Lambda, Amazon DynamoDB, and AWS Fargate remove server management, scale automatically, and charge for actual use.\n\nWhy the others are wrong:\n• With serverless, you do not manage the operating system.\n• Serverless is usage-based, not fixed monthly pricing.\n• Serverless is event-driven; code runs only when needed.",
    "service": "Serverless",
    "source": "X-Q24"
  },
  {
    "id": 479,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service gives a single view of security alerts and runs automated checks against best practices such as the CIS AWS Foundations Benchmark?",
    "options": [
      "AWS Shield",
      "Amazon Detective",
      "AWS Artifact",
      "AWS Security Hub"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Security Hub collects findings from services such as GuardDuty, Inspector, and Macie in one place, and runs automated security checks against standards like CIS and AWS Foundational Security Best Practices.\n\nWhy the others are wrong:\n• Detective helps investigate the root cause of findings.\n• Artifact provides compliance reports and agreements.\n• Shield protects against DDoS attacks.",
    "service": "AWS Security Hub",
    "source": "X-Q25"
  },
  {
    "id": 480,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A security team needs to investigate a GuardDuty finding and find the root cause by analyzing related activity across logs. Which AWS service is designed for this?",
    "options": [
      "AWS Config",
      "Amazon Detective",
      "Amazon Macie",
      "AWS Audit Manager"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Detective automatically collects log data (CloudTrail, VPC Flow Logs, GuardDuty findings, EKS audit logs) and builds graphs so you can investigate the root cause of security issues.\n\nWhy the others are wrong:\n• AWS Config tracks configuration changes, not security investigations.\n• Macie finds sensitive data in Amazon S3.\n• Audit Manager collects evidence for compliance audits.",
    "service": "Amazon Detective",
    "source": "X-Q26"
  },
  {
    "id": 481,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company needs to store database passwords securely and rotate them automatically on a schedule. Which AWS service should it use?",
    "options": [
      "AWS Secrets Manager",
      "AWS Artifact",
      "AWS Certificate Manager (ACM)",
      "Amazon Cognito"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Secrets Manager stores secrets such as database credentials and API keys, encrypts them with AWS KMS, and can rotate them automatically, including built-in rotation for Amazon RDS.\n\nWhy the others are wrong:\n• ACM manages SSL/TLS certificates, not passwords.\n• Cognito handles sign-up and sign-in for application users.\n• Artifact provides compliance reports.",
    "service": "AWS Secrets Manager",
    "source": "X-Q27"
  },
  {
    "id": 482,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service can provision, manage, and automatically renew public SSL/TLS certificates for use with Elastic Load Balancing and Amazon CloudFront at no extra charge?",
    "options": [
      "AWS Certificate Manager (ACM)",
      "AWS Secrets Manager",
      "AWS KMS",
      "AWS CloudHSM"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Certificate Manager issues public SSL/TLS certificates at no cost for use with integrated services such as ELB, CloudFront, and API Gateway, and renews them automatically.\n\nWhy the others are wrong:\n• KMS manages encryption keys, not certificates.\n• CloudHSM provides dedicated hardware security modules.\n• Secrets Manager stores and rotates secrets such as passwords.",
    "service": "AWS Certificate Manager",
    "source": "X-Q28"
  },
  {
    "id": 483,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company wants to add sign-up, sign-in, and access control for users of its web and mobile apps, including sign-in through social identity providers. Which AWS service should it use?",
    "options": [
      "AWS Directory Service",
      "Amazon Cognito",
      "AWS IAM",
      "AWS Organizations"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Cognito provides user sign-up, sign-in, and access control for web and mobile apps. It supports social identity providers such as Google and Facebook and enterprise providers through SAML and OIDC.\n\nWhy the others are wrong:\n• IAM controls access to AWS resources, not end users of your applications.\n• Directory Service provides managed Microsoft Active Directory.\n• Organizations manages multiple AWS accounts.",
    "service": "Amazon Cognito",
    "source": "X-Q29"
  },
  {
    "id": 484,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company wants its employees to use one set of credentials to sign in to multiple AWS accounts and business applications. Which AWS service should it use?",
    "options": [
      "IAM access keys",
      "Amazon Cognito",
      "AWS Secrets Manager",
      "AWS IAM Identity Center (successor to AWS Single Sign-On)"
    ],
    "answer": [
      3
    ],
    "explanation": "IAM Identity Center gives workforce users single sign-on access to multiple AWS accounts in AWS Organizations and to business applications. It can connect to an existing identity provider such as Microsoft Entra ID or Okta.\n\nWhy the others are wrong:\n• Cognito is for customers of your apps, not for workforce access to AWS accounts.\n• Secrets Manager stores secrets; it does not provide sign-on.\n• Access keys are for programmatic access and are not single sign-on.",
    "service": "AWS IAM Identity Center",
    "source": "X-Q30"
  },
  {
    "id": 485,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company wants to continuously collect evidence from its AWS usage to prepare for audits against standards such as PCI DSS and GDPR. Which AWS service should it use?",
    "options": [
      "Amazon Inspector",
      "AWS Audit Manager",
      "AWS Artifact",
      "AWS Trusted Advisor"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Audit Manager continuously collects evidence from your AWS usage and maps it to prebuilt frameworks such as PCI DSS, GDPR, and HIPAA, which makes audits easier.\n\nWhy the others are wrong:\n• Artifact gives AWS's own compliance reports, not evidence about your usage.\n• Trusted Advisor checks for best practices, not audit evidence.\n• Inspector scans for software vulnerabilities.",
    "service": "AWS Audit Manager",
    "source": "X-Q31"
  },
  {
    "id": 486,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A security administrator wants to centrally manage AWS WAF rules, AWS Shield Advanced protections, and security groups across all accounts in AWS Organizations. Which service should be used?",
    "options": [
      "AWS Config",
      "AWS Network Firewall",
      "AWS Firewall Manager",
      "Amazon GuardDuty"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Firewall Manager lets you centrally set up and manage firewall rules across accounts and applications in AWS Organizations, including WAF rules, Shield Advanced, security groups, and Network Firewall policies.\n\nWhy the others are wrong:\n• Network Firewall is a managed firewall for a VPC, but does not manage policies across accounts by itself.\n• GuardDuty detects threats; it does not manage firewall rules.\n• AWS Config evaluates configurations but does not deploy firewall rules.",
    "service": "AWS Firewall Manager",
    "source": "X-Q32"
  },
  {
    "id": 487,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company needs a managed, stateful network firewall with intrusion prevention to filter traffic at the perimeter of its VPC. Which AWS service should it use?",
    "options": [
      "AWS Network Firewall",
      "AWS WAF",
      "Security groups",
      "Amazon Route 53 Resolver"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Network Firewall is a managed, stateful network firewall and intrusion detection and prevention service for VPCs.\n\nWhy the others are wrong:\n• Security groups are instance-level firewalls without intrusion prevention.\n• AWS WAF protects web applications at layer 7 (HTTP/HTTPS) only.\n• Route 53 Resolver handles DNS resolution.",
    "service": "AWS Network Firewall",
    "source": "X-Q33"
  },
  {
    "id": 488,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service continuously scans Amazon EC2 instances, container images in Amazon ECR, and AWS Lambda functions for software vulnerabilities and unintended network exposure?",
    "options": [
      "Amazon Macie",
      "AWS Shield",
      "Amazon GuardDuty",
      "Amazon Inspector"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Inspector automatically discovers workloads and continuously scans them for known software vulnerabilities (CVEs) and unintended network exposure.\n\nWhy the others are wrong:\n• GuardDuty detects threats from log and event data.\n• Macie finds sensitive data in Amazon S3.\n• Shield protects against DDoS attacks.",
    "service": "Amazon Inspector",
    "source": "X-Q34"
  },
  {
    "id": 489,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service uses machine learning to discover and protect sensitive data such as personally identifiable information (PII) in Amazon S3?",
    "options": [
      "Amazon Macie",
      "Amazon GuardDuty",
      "Amazon Comprehend",
      "AWS Security Hub"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Macie uses machine learning and pattern matching to find and report sensitive data such as PII in Amazon S3 buckets.\n\nWhy the others are wrong:\n• GuardDuty detects threats, not sensitive data.\n• Security Hub collects findings, including Macie findings, but does not scan data itself.\n• Comprehend is a general NLP service, not an S3 data security service.",
    "service": "Amazon Macie",
    "source": "X-Q35"
  },
  {
    "id": 490,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service detects threats by analyzing data sources such as AWS CloudTrail events, VPC Flow Logs, and DNS logs, without needing agents?",
    "options": [
      "Amazon GuardDuty",
      "AWS Config",
      "AWS Audit Manager",
      "Amazon Inspector"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon GuardDuty is a threat detection service that continuously analyzes CloudTrail events, VPC Flow Logs, and DNS logs (and more) to find malicious or unauthorized activity.\n\nWhy the others are wrong:\n• Inspector scans for software vulnerabilities.\n• AWS Config tracks resource configurations.\n• Audit Manager collects audit evidence.",
    "service": "Amazon GuardDuty",
    "source": "X-Q36"
  },
  {
    "id": 491,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company must make sure that no account in its organization can launch resources outside of two approved AWS Regions. What is the MOST effective way to enforce this?",
    "options": [
      "Send a monthly email reminder to developers",
      "Use a service control policy (SCP) in AWS Organizations",
      "Enable AWS CloudTrail in all Regions",
      "Use AWS Trusted Advisor checks"
    ],
    "answer": [
      1
    ],
    "explanation": "SCPs set the maximum permissions for accounts in an organization. An SCP that denies actions outside the approved Regions applies to every user and role in the affected accounts, including the root user.\n\nWhy the others are wrong:\n• Reminders do not enforce anything.\n• Trusted Advisor gives recommendations but does not block actions.\n• CloudTrail records actions after they happen but does not prevent them.",
    "service": "AWS Organizations (SCPs)",
    "source": "X-Q37"
  },
  {
    "id": 492,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service helps set up and govern a secure, multi-account AWS environment using preconfigured best-practice guardrails (controls)?",
    "options": [
      "AWS Control Tower",
      "AWS Service Catalog",
      "AWS Config",
      "AWS Systems Manager"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Control Tower automates setting up a landing zone with AWS Organizations, IAM Identity Center, logging, and preventive and detective controls (guardrails).\n\nWhy the others are wrong:\n• AWS Config is one of the services used by Control Tower, but it does not set up a multi-account environment.\n• Systems Manager manages operations on resources.\n• Service Catalog provides approved products to users.",
    "service": "AWS Control Tower",
    "source": "X-Q38"
  },
  {
    "id": 493,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which actions should be done with the AWS account root user only, and NOT with an IAM user?",
    "options": [
      "Launch an Amazon EC2 instance",
      "Create an IAM user",
      "Create an Amazon S3 bucket",
      "Close the AWS account",
      "Change the account's support plan"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "Some tasks need the root user, including changing account settings such as the account name or root password, closing the account, and changing the AWS Support plan.\n\nWhy the others are wrong:\n• IAM users with permissions can create other IAM users.\n• IAM users can launch EC2 instances.\n• IAM users can create S3 buckets.",
    "service": "AWS account root user",
    "source": "X-Q39"
  },
  {
    "id": 494,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which of the following are recommended best practices for protecting the AWS account root user?",
    "options": [
      "Share the root user password with the operations team",
      "Store the root password in the application code",
      "Create access keys for the root user for daily scripts",
      "Do not use the root user for everyday tasks",
      "Enable multi-factor authentication (MFA)"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "AWS recommends enabling MFA on the root user, not creating root access keys, and using the root user only for the few tasks that need it.\n\nWhy the others are wrong:\n• Root credentials should never be shared.\n• Root access keys should not exist; use IAM roles instead.\n• Passwords should never be stored in code.",
    "service": "AWS account root user",
    "source": "X-Q40"
  },
  {
    "id": 495,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "An application on an Amazon EC2 instance needs to read objects from an Amazon S3 bucket. What is the MOST secure way to give the application access?",
    "options": [
      "Make the S3 bucket public",
      "Use the root user's access keys",
      "Attach an IAM role to the instance with a policy that allows reading the bucket",
      "Store an IAM user's access keys in a file on the instance"
    ],
    "answer": [
      2
    ],
    "explanation": "An IAM role attached to the instance (through an instance profile) gives temporary credentials that are rotated automatically. Granting only read access to the bucket follows least privilege.\n\nWhy the others are wrong:\n• Long-term access keys on the instance can be leaked and must be rotated by hand.\n• A public bucket lets anyone read the data.\n• Root access keys must never be used for applications.",
    "service": "IAM roles",
    "source": "X-Q41"
  },
  {
    "id": 496,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service creates and manages the cryptographic keys used to encrypt data in many AWS services, with integration with AWS CloudTrail to log key use?",
    "options": [
      "AWS Key Management Service (AWS KMS)",
      "Amazon Macie",
      "AWS Certificate Manager",
      "AWS Secrets Manager"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS KMS lets you create and control encryption keys. It integrates with most AWS services for encryption at rest, and key use is logged in CloudTrail.\n\nWhy the others are wrong:\n• Secrets Manager stores secrets but uses KMS for encryption.\n• ACM manages SSL/TLS certificates.\n• Macie finds sensitive data.",
    "service": "AWS KMS",
    "source": "X-Q42"
  },
  {
    "id": 497,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the shared responsibility model, which of the following is a responsibility of the customer when using AWS Lambda?",
    "options": [
      "Writing secure function code and managing IAM permissions",
      "Managing the physical servers",
      "Patching the underlying operating system",
      "Scaling the underlying infrastructure"
    ],
    "answer": [
      0
    ],
    "explanation": "For managed services like Lambda, AWS manages the OS, runtime patching, servers, and scaling. The customer is still responsible for function code, data, and IAM permissions.\n\nWhy the others are wrong:\n• AWS patches the OS for Lambda.\n• AWS manages the physical servers.\n• Lambda scales automatically; AWS manages the infrastructure.",
    "service": "Shared responsibility model",
    "source": "X-Q43"
  },
  {
    "id": 498,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Under the shared responsibility model, which of the following is AWS responsible for when a customer uses Amazon RDS?",
    "options": [
      "Deciding whether to encrypt the database",
      "Creating database users and granting permissions",
      "Patching the database engine and the operating system",
      "Configuring security group rules"
    ],
    "answer": [
      2
    ],
    "explanation": "For Amazon RDS, AWS manages the host, the OS, and patching of the database engine (during the maintenance window). The customer manages database users, network access rules, and encryption choices.\n\nWhy the others are wrong:\n• Database users and permissions are the customer's job.\n• Security group rules are the customer's job.\n• Choosing encryption is the customer's job.",
    "service": "Shared responsibility model",
    "source": "X-Q44"
  },
  {
    "id": 499,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Where can a customer download AWS compliance reports, such as SOC reports and ISO certifications, on demand?",
    "options": [
      "AWS Audit Manager",
      "AWS Trusted Advisor",
      "AWS Artifact",
      "AWS Health Dashboard"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Artifact is a self-service portal for on-demand access to AWS compliance reports (SOC, PCI, ISO) and for accepting agreements such as the Business Associate Addendum (BAA).\n\nWhy the others are wrong:\n• Audit Manager collects evidence about your own usage.\n• Trusted Advisor gives best-practice checks.\n• The Health Dashboard shows service events affecting you.",
    "service": "AWS Artifact",
    "source": "X-Q45"
  },
  {
    "id": 500,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS resource gives information about the security and compliance programs AWS participates in, such as HIPAA, FedRAMP, and GDPR?",
    "options": [
      "AWS Compliance Center and the AWS Compliance Programs website",
      "AWS Pricing Calculator",
      "AWS Marketplace",
      "Amazon Inspector"
    ],
    "answer": [
      0
    ],
    "explanation": "The AWS Compliance Programs pages and the AWS Customer Compliance Center describe the compliance programs AWS supports and how customers can meet their compliance needs.\n\nWhy the others are wrong:\n• Marketplace is for buying third-party software.\n• Pricing Calculator estimates costs.\n• Inspector scans for vulnerabilities.",
    "service": "AWS Compliance programs",
    "source": "X-Q46"
  },
  {
    "id": 501,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which features should be used to encrypt data in transit between users and an application running behind an Application Load Balancer?",
    "options": [
      "VPC Flow Logs",
      "S3 server-side encryption",
      "Amazon EBS encryption",
      "An HTTPS listener with a certificate from AWS Certificate Manager"
    ],
    "answer": [
      3
    ],
    "explanation": "An HTTPS listener with an SSL/TLS certificate from ACM encrypts traffic between clients and the load balancer.\n\nWhy the others are wrong:\n• EBS encryption protects data at rest on volumes.\n• S3 server-side encryption protects data at rest in S3.\n• VPC Flow Logs record traffic metadata and do not encrypt anything.",
    "service": "Encryption in transit",
    "source": "X-Q47"
  },
  {
    "id": 502,
    "domain": "Security and Compliance",
    "type": "multiple",
    "question": "Which statements about security groups and network ACLs are correct?",
    "options": [
      "Network ACLs are stateful",
      "Network ACLs operate at the subnet level",
      "Security groups support explicit deny rules",
      "Network ACLs apply only to individual instances",
      "Security groups are stateful"
    ],
    "answer": [
      1,
      4
    ],
    "explanation": "Security groups are stateful firewalls for instances (elastic network interfaces) and support only allow rules. Network ACLs are stateless and apply at the subnet level, with both allow and deny rules.\n\nWhy the others are wrong:\n• Network ACLs are stateless; return traffic must be allowed explicitly.\n• Security groups have only allow rules.\n• Network ACLs apply to whole subnets, not individual instances.",
    "service": "Security groups / Network ACLs",
    "source": "X-Q48"
  },
  {
    "id": 503,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company wants to access Amazon S3 from its VPC without sending traffic over the public internet. Which feature should it use?",
    "options": [
      "A VPC gateway endpoint",
      "A NAT gateway",
      "An internet gateway",
      "AWS Global Accelerator"
    ],
    "answer": [
      0
    ],
    "explanation": "A VPC gateway endpoint (for S3 and DynamoDB) or an interface endpoint (AWS PrivateLink) lets resources in a VPC reach AWS services privately, without an internet gateway or NAT.\n\nWhy the others are wrong:\n• An internet gateway sends traffic to the internet.\n• A NAT gateway also sends traffic to the public endpoint over the internet path.\n• Global Accelerator improves global application performance; it does not give private S3 access.",
    "service": "VPC endpoints",
    "source": "X-Q49"
  },
  {
    "id": 504,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service records configuration changes to AWS resources over time and can evaluate them against rules to find non-compliant resources?",
    "options": [
      "Amazon CloudWatch",
      "AWS X-Ray",
      "AWS CloudTrail",
      "AWS Config"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Config records resource configurations and their change history, and AWS Config rules evaluate resources for compliance with desired settings.\n\nWhy the others are wrong:\n• CloudTrail records API calls (who did what), not configuration state over time.\n• CloudWatch monitors metrics and logs.\n• X-Ray traces requests through applications.",
    "service": "AWS Config",
    "source": "X-Q50"
  },
  {
    "id": 505,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "A company needs to find out which IAM user deleted an Amazon EC2 instance yesterday. Which AWS service should it use?",
    "options": [
      "AWS CloudTrail",
      "AWS Config",
      "Amazon Inspector",
      "Amazon CloudWatch"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS CloudTrail records API activity in the account, including who made the call, when, from where, and what the request was. Event history keeps 90 days of management events.\n\nWhy the others are wrong:\n• AWS Config shows that the instance changed but CloudTrail shows who made the call.\n• CloudWatch monitors metrics and logs, not API identity.\n• Inspector scans for vulnerabilities.",
    "service": "AWS CloudTrail",
    "source": "X-Q51"
  },
  {
    "id": 506,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service gives the customer a dedicated, single-tenant hardware security module (HSM) in the AWS Cloud to meet strict compliance requirements?",
    "options": [
      "AWS Nitro Enclaves",
      "AWS Secrets Manager",
      "AWS CloudHSM",
      "AWS KMS"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS CloudHSM provides dedicated, FIPS 140-validated HSMs that only the customer controls.\n\nWhy the others are wrong:\n• KMS is a multi-tenant managed service (it uses HSMs, but they are not dedicated to you).\n• Secrets Manager stores secrets.\n• Nitro Enclaves are isolated compute environments in EC2, not HSMs.",
    "service": "AWS CloudHSM",
    "source": "X-Q52"
  },
  {
    "id": 507,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which AWS service helps protect web applications from common exploits such as SQL injection and cross-site scripting?",
    "options": [
      "AWS WAF",
      "Security groups",
      "Amazon GuardDuty",
      "AWS Shield Standard"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS WAF is a web application firewall. It filters HTTP/HTTPS requests with rules, including managed rules for SQL injection and cross-site scripting.\n\nWhy the others are wrong:\n• Shield Standard protects against network-layer DDoS attacks.\n• GuardDuty detects threats but does not block web requests.\n• Security groups filter by IP, port, and protocol, not request content.",
    "service": "AWS WAF",
    "source": "X-Q53"
  },
  {
    "id": 508,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Where should a customer report suspected abuse of AWS resources, such as an EC2 instance sending spam or attacking other sites?",
    "options": [
      "AWS Partner Network",
      "AWS Trust & Safety team",
      "AWS Marketplace",
      "AWS Professional Services"
    ],
    "answer": [
      1
    ],
    "explanation": "The AWS Trust & Safety team handles reports of abuse coming from AWS resources, such as spam, port scanning, DDoS attacks, or malware.\n\nWhy the others are wrong:\n• Professional Services provides consulting.\n• Marketplace sells third-party software.\n• The Partner Network is a program for partners.",
    "service": "AWS Trust & Safety",
    "source": "X-Q54"
  },
  {
    "id": 509,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which IAM feature should be used to give users in another AWS account temporary access to resources in your account?",
    "options": [
      "Creating root access keys",
      "IAM role with a trust policy for the other account",
      "Sharing an IAM user's password",
      "An S3 access point"
    ],
    "answer": [
      1
    ],
    "explanation": "Cross-account access is done with an IAM role whose trust policy allows principals in the other account to assume it. AWS STS then gives temporary credentials.\n\nWhy the others are wrong:\n• Sharing passwords breaks security best practices.\n• Root access keys should not be created.\n• An S3 access point only controls access to an S3 bucket.",
    "service": "IAM roles",
    "source": "X-Q55"
  },
  {
    "id": 510,
    "domain": "Security and Compliance",
    "type": "single",
    "question": "Which tool helps a company find resources, such as S3 buckets or IAM roles, that are shared with external entities outside its account or organization?",
    "options": [
      "IAM Access Analyzer",
      "AWS Health Dashboard",
      "Amazon CloudWatch",
      "AWS Cost Explorer"
    ],
    "answer": [
      0
    ],
    "explanation": "IAM Access Analyzer finds resources shared with external principals, and can also find unused access and validate IAM policies.\n\nWhy the others are wrong:\n• Cost Explorer analyzes spending.\n• CloudWatch monitors metrics and logs.\n• The Health Dashboard shows AWS service events.",
    "service": "IAM Access Analyzer",
    "source": "X-Q56"
  },
  {
    "id": 511,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to run containers without managing servers or clusters of EC2 instances. Which AWS service should it use?",
    "options": [
      "AWS Fargate",
      "AWS Outposts",
      "Amazon Lightsail",
      "Amazon EC2 Auto Scaling"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Fargate is a serverless compute engine for containers that works with Amazon ECS and Amazon EKS. You do not provision or manage servers.\n\nWhy the others are wrong:\n• EC2 Auto Scaling scales EC2 instances that you manage.\n• Lightsail offers simple virtual private servers.\n• Outposts runs AWS infrastructure on premises.",
    "service": "AWS Fargate",
    "source": "X-Q57"
  },
  {
    "id": 512,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company runs Kubernetes on premises and wants a managed Kubernetes service on AWS. Which service should it use?",
    "options": [
      "Amazon ECS",
      "Amazon ECR",
      "AWS Batch",
      "Amazon EKS"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Elastic Kubernetes Service (Amazon EKS) is a managed Kubernetes service that runs the Kubernetes control plane for you.\n\nWhy the others are wrong:\n• ECS is AWS's own container orchestrator, not Kubernetes.\n• AWS Batch runs batch jobs.\n• ECR stores container images.",
    "service": "Amazon EKS",
    "source": "X-Q58"
  },
  {
    "id": 513,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A small business wants a simple way to launch a website with a virtual server, storage, and a static IP address for a low, predictable monthly price. Which AWS service is the BEST fit?",
    "options": [
      "AWS Outposts",
      "AWS Elastic Beanstalk",
      "Amazon Lightsail",
      "Amazon EC2"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon Lightsail bundles virtual servers, storage, data transfer, DNS, and static IPs into simple, low-cost monthly plans. It is designed for simple workloads and users new to the cloud.\n\nWhy the others are wrong:\n• EC2 is more flexible but more complex, with usage-based pricing.\n• Elastic Beanstalk deploys applications on EC2 and other resources with usage-based pricing.\n• Outposts is on-premises AWS infrastructure.",
    "service": "Amazon Lightsail",
    "source": "X-Q59"
  },
  {
    "id": 514,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company needs to run AWS services in its own data center for low-latency access to on-premises systems, using the same APIs and tools as in AWS Regions. Which service should it use?",
    "options": [
      "AWS Local Zones",
      "AWS Outposts",
      "AWS Direct Connect",
      "AWS Wavelength"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Outposts is fully managed AWS infrastructure installed in the customer's data center, giving the same AWS services, APIs, and tools on premises.\n\nWhy the others are wrong:\n• Local Zones are AWS-run infrastructure near large cities, not in your data center.\n• Wavelength runs AWS compute inside telecom 5G networks.\n• Direct Connect is a private network connection, not compute.",
    "service": "AWS Outposts",
    "source": "X-Q60"
  },
  {
    "id": 515,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A gaming company wants to run latency-sensitive workloads closer to end users in a large city where there is no AWS Region. Which AWS infrastructure option should it use?",
    "options": [
      "AWS Outposts",
      "Availability Zones in the nearest Region",
      "Edge locations",
      "AWS Local Zones"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Local Zones put compute, storage, and database services close to large population and industry centers, giving single-digit millisecond latency to users there.\n\nWhy the others are wrong:\n• Edge locations are for CloudFront caching and Route 53, not general compute.\n• The nearest Region may be too far for very low latency.\n• Outposts must be installed in the customer's own facility.",
    "service": "AWS Local Zones",
    "source": "X-Q61"
  },
  {
    "id": 516,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS infrastructure offering embeds AWS compute and storage inside telecommunications providers' 5G networks for ultra-low-latency mobile applications?",
    "options": [
      "AWS Wavelength",
      "Amazon CloudFront",
      "AWS Ground Station",
      "AWS Local Zones"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Wavelength Zones are inside telecom providers' 5G networks, so traffic from 5G devices reaches applications without leaving the telecom network.\n\nWhy the others are wrong:\n• Local Zones are near cities but are not inside 5G networks.\n• CloudFront is a content delivery network.\n• Ground Station controls satellite communications.",
    "service": "AWS Wavelength",
    "source": "X-Q62"
  },
  {
    "id": 517,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a fully managed message queue that helps decouple the components of an application?",
    "options": [
      "Amazon Kinesis Data Streams",
      "Amazon SQS",
      "AWS Step Functions",
      "Amazon SNS"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Simple Queue Service (SQS) is a fully managed message queue. Producers put messages in the queue and consumers process them at their own pace, which decouples components.\n\nWhy the others are wrong:\n• SNS is publish/subscribe messaging that pushes messages to many subscribers.\n• Kinesis Data Streams is for real-time streaming data.\n• Step Functions orchestrates workflows.",
    "service": "Amazon SQS",
    "source": "X-Q63"
  },
  {
    "id": 518,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to send one message to many subscribers at once, such as email addresses, SMS numbers, SQS queues, and Lambda functions. Which service should it use?",
    "options": [
      "Amazon SNS",
      "AWS AppSync",
      "Amazon SQS",
      "Amazon SES"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Simple Notification Service (SNS) is a publish/subscribe service. A message published to a topic goes to all subscribers (fan-out).\n\nWhy the others are wrong:\n• SQS delivers each message to one consumer from a queue.\n• SES is for sending bulk and transactional email only.\n• AppSync is a managed GraphQL service.",
    "service": "Amazon SNS",
    "source": "X-Q64"
  },
  {
    "id": 519,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to build an event-driven application that routes events from AWS services, its own applications, and SaaS partners to targets based on rules. Which service should it use?",
    "options": [
      "AWS Glue",
      "Amazon MQ",
      "Amazon EventBridge",
      "AWS Batch"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon EventBridge is a serverless event bus. Rules match incoming events from AWS services, custom applications, and SaaS partners and send them to targets such as Lambda, SQS, or Step Functions. It can also run schedules.\n\nWhy the others are wrong:\n• AWS Batch runs batch computing jobs.\n• Amazon MQ is a managed message broker for ActiveMQ and RabbitMQ.\n• AWS Glue is a data integration (ETL) service.",
    "service": "Amazon EventBridge",
    "source": "X-Q65"
  },
  {
    "id": 520,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to coordinate several AWS Lambda functions into a visual workflow with retries, branching, and error handling. Which service should it use?",
    "options": [
      "Amazon SQS",
      "AWS Step Functions",
      "Amazon EventBridge",
      "AWS CodePipeline"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Step Functions is a serverless orchestration service. You define workflows as state machines with built-in retries, branching, parallel steps, and error handling.\n\nWhy the others are wrong:\n• SQS is a message queue, not a workflow engine.\n• CodePipeline orchestrates software release pipelines.\n• EventBridge routes events but does not manage multi-step workflows.",
    "service": "AWS Step Functions",
    "source": "X-Q66"
  },
  {
    "id": 521,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to create, publish, and secure REST and WebSocket APIs that call AWS Lambda functions. Which service should it use?",
    "options": [
      "Amazon API Gateway",
      "Amazon Route 53",
      "Elastic Load Balancing",
      "AWS AppSync"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon API Gateway is a fully managed service for creating, publishing, securing, and monitoring REST, HTTP, and WebSocket APIs at any scale, with direct Lambda integration.\n\nWhy the others are wrong:\n• Elastic Load Balancing distributes traffic but is not a full API management service.\n• AppSync is for GraphQL APIs.\n• Route 53 is a DNS service.",
    "service": "Amazon API Gateway",
    "source": "X-Q67"
  },
  {
    "id": 522,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service makes it easy to build and host full-stack web and mobile applications, with CI/CD from a Git repository?",
    "options": [
      "AWS CodeCommit",
      "AWS Batch",
      "Amazon Lightsail",
      "AWS Amplify"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Amplify provides tools and hosting to build full-stack web and mobile apps, with built-in CI/CD that deploys when you push to a connected Git branch.\n\nWhy the others are wrong:\n• CodeCommit was a Git repository service; it does not host web apps.\n• Lightsail offers simple virtual servers.\n• AWS Batch runs batch jobs.",
    "service": "AWS Amplify",
    "source": "X-Q68"
  },
  {
    "id": 523,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a fully managed continuous delivery service that automates the build, test, and deploy phases of a release process?",
    "options": [
      "AWS CodeDeploy",
      "AWS CodePipeline",
      "AWS CodeBuild",
      "AWS CloudFormation"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS CodePipeline automates release pipelines. It connects stages such as source, build (CodeBuild), test, and deploy (CodeDeploy, CloudFormation, ECS).\n\nWhy the others are wrong:\n• CodeBuild only compiles code and runs tests.\n• CodeDeploy only automates deployments.\n• CloudFormation provisions infrastructure from templates.",
    "service": "AWS CodePipeline",
    "source": "X-Q69"
  },
  {
    "id": 524,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service compiles source code, runs tests, and produces software packages, without needing to manage build servers?",
    "options": [
      "AWS X-Ray",
      "AWS CodeDeploy",
      "AWS CodeArtifact",
      "AWS CodeBuild"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS CodeBuild is a fully managed continuous integration service that compiles source code, runs tests, and produces artifacts. You pay by the minute of build time.\n\nWhy the others are wrong:\n• CodeDeploy deploys applications.\n• CodeArtifact is a package repository.\n• X-Ray traces application requests.",
    "service": "AWS CodeBuild",
    "source": "X-Q70"
  },
  {
    "id": 525,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A developer wants to run AWS CLI commands from the AWS Management Console in a browser, without installing anything locally. Which feature should they use?",
    "options": [
      "AWS SDK for Python",
      "AWS Systems Manager Session Manager",
      "Amazon WorkSpaces",
      "AWS CloudShell"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS CloudShell is a browser-based shell launched from the console. It comes with the AWS CLI and common tools and is already authenticated with your console credentials.\n\nWhy the others are wrong:\n• Session Manager connects to instances, not the AWS CLI in the console.\n• An SDK must be installed and used in code.\n• WorkSpaces provides virtual desktops.",
    "service": "AWS CloudShell",
    "source": "X-Q71"
  },
  {
    "id": 526,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A developer wants to trace requests as they travel through a distributed application to find performance bottlenecks. Which AWS service should they use?",
    "options": [
      "AWS CloudTrail",
      "Amazon Inspector",
      "AWS X-Ray",
      "AWS Config"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS X-Ray traces requests across services and shows a service map, latency, and errors, which helps find bottlenecks in distributed and microservices applications.\n\nWhy the others are wrong:\n• CloudTrail records API calls to AWS, not application request traces.\n• AWS Config tracks resource configuration.\n• Inspector scans for vulnerabilities.",
    "service": "AWS X-Ray",
    "source": "X-Q72"
  },
  {
    "id": 527,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a fully managed service that lets developers and data scientists build, train, and deploy machine learning models at scale?",
    "options": [
      "Amazon SageMaker AI",
      "Amazon Comprehend",
      "Amazon Lex",
      "Amazon Rekognition"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon SageMaker AI provides tools to build, train, tune, and deploy your own machine learning models.\n\nWhy the others are wrong:\n• Rekognition is a ready-made image and video analysis service.\n• Comprehend is a ready-made natural language processing service.\n• Lex builds chatbots.",
    "service": "Amazon SageMaker AI",
    "source": "X-Q73"
  },
  {
    "id": 528,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to build a generative AI application using foundation models from Amazon and other leading AI companies through a single API, without managing infrastructure. Which service should it use?",
    "options": [
      "Amazon Bedrock",
      "Amazon Polly",
      "AWS Glue",
      "Amazon Textract"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Bedrock is a fully managed service that gives API access to foundation models from Amazon and other model providers, with features for customizing models and building agents and RAG applications.\n\nWhy the others are wrong:\n• Polly converts text to speech.\n• Textract extracts text and data from documents.\n• Glue is a data integration service.",
    "service": "Amazon Bedrock",
    "source": "X-Q74"
  },
  {
    "id": 529,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a generative AI assistant that can answer questions, generate code, and help with AWS tasks for developers and business users?",
    "options": [
      "Amazon Kendra",
      "Amazon Q",
      "Amazon Personalize",
      "Amazon Lex"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Q is a generative AI assistant. Amazon Q Developer helps with code and AWS tasks, and Amazon Q Business answers questions using company data.\n\nWhy the others are wrong:\n• Kendra is an intelligent enterprise search service.\n• Lex is for building your own chatbots.\n• Personalize creates recommendations.",
    "service": "Amazon Q",
    "source": "X-Q75"
  },
  {
    "id": 530,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to automatically extract text, handwriting, tables, and form data from scanned documents. Which AWS service should it use?",
    "options": [
      "Amazon Rekognition",
      "Amazon Comprehend",
      "Amazon Translate",
      "Amazon Textract"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Textract uses machine learning to extract printed text, handwriting, forms, and tables from scanned documents.\n\nWhy the others are wrong:\n• Comprehend analyzes text that you already have, for sentiment, entities, and more.\n• Rekognition analyzes images and video for objects, faces, and scenes.\n• Translate translates text between languages.",
    "service": "Amazon Textract",
    "source": "X-Q76"
  },
  {
    "id": 531,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to analyze customer reviews to find their sentiment (positive, negative, or neutral) and key phrases. Which AWS service should it use?",
    "options": [
      "Amazon Comprehend",
      "Amazon Transcribe",
      "Amazon Polly",
      "Amazon Kendra"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Comprehend is a natural language processing (NLP) service that finds sentiment, entities, key phrases, language, and topics in text.\n\nWhy the others are wrong:\n• Transcribe converts speech to text.\n• Polly converts text to speech.\n• Kendra is an enterprise search service.",
    "service": "Amazon Comprehend",
    "source": "X-Q77"
  },
  {
    "id": 532,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to convert recorded customer service calls into text. Which AWS service should it use?",
    "options": [
      "Amazon Lex",
      "Amazon Transcribe",
      "Amazon Translate",
      "Amazon Polly"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon Transcribe is an automatic speech recognition (speech-to-text) service.\n\nWhy the others are wrong:\n• Polly does the opposite: text to speech.\n• Translate converts text between languages.\n• Lex builds conversational chatbots.",
    "service": "Amazon Transcribe",
    "source": "X-Q78"
  },
  {
    "id": 533,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to add a chatbot with voice and text conversations to its website. Which AWS service should it use to build the conversational interface?",
    "options": [
      "Amazon Lex",
      "Amazon Translate",
      "Amazon Forecast",
      "Amazon Rekognition"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Lex builds conversational interfaces (chatbots) using voice and text, with automatic speech recognition and natural language understanding. It is the technology behind Alexa.\n\nWhy the others are wrong:\n• Translate translates text.\n• Rekognition analyzes images and video.\n• Forecast predicts time-series values.",
    "service": "Amazon Lex",
    "source": "X-Q79"
  },
  {
    "id": 534,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "An online store wants to give customers personalized product recommendations based on their browsing history. Which AWS service should it use?",
    "options": [
      "Amazon Comprehend",
      "Amazon Athena",
      "Amazon Personalize",
      "Amazon Kendra"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon Personalize creates real-time personalized recommendations using the same type of machine learning technology used by Amazon.com.\n\nWhy the others are wrong:\n• Kendra is enterprise search.\n• Comprehend analyzes text.\n• Athena runs SQL queries on S3 data.",
    "service": "Amazon Personalize",
    "source": "X-Q80"
  },
  {
    "id": 535,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to give employees an intelligent search service that finds answers in documents stored across many internal sources. Which AWS service should it use?",
    "options": [
      "Amazon Kendra",
      "AWS Glue Data Catalog",
      "Amazon OpenSearch Service",
      "Amazon Redshift"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Kendra is an intelligent enterprise search service that uses machine learning to answer natural language questions from content across many data sources.\n\nWhy the others are wrong:\n• OpenSearch Service is a search and analytics engine that you configure yourself; it is not a ready-made ML search for documents.\n• Redshift is a data warehouse.\n• The Glue Data Catalog stores metadata about datasets.",
    "service": "Amazon Kendra",
    "source": "X-Q81"
  },
  {
    "id": 536,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service should a company use to collect and process large streams of real-time data, such as website clickstreams and IoT telemetry?",
    "options": [
      "Amazon S3 Glacier",
      "AWS Snowball Edge",
      "Amazon RDS",
      "Amazon Kinesis Data Streams"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon Kinesis Data Streams collects and processes large streams of data records in real time. Amazon Data Firehose can load streaming data into destinations such as S3 and Redshift.\n\nWhy the others are wrong:\n• S3 Glacier is for archiving data.\n• Snowball Edge moves data offline.\n• RDS is a relational database, not a streaming service.",
    "service": "Amazon Kinesis",
    "source": "X-Q82"
  },
  {
    "id": 537,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service is a serverless data integration service used to discover, prepare, and combine data for analytics (ETL)?",
    "options": [
      "Amazon EMR",
      "AWS Glue",
      "Amazon Athena",
      "Amazon QuickSight"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Glue is a serverless ETL and data integration service. It includes crawlers that discover data and a Data Catalog that stores metadata.\n\nWhy the others are wrong:\n• QuickSight is a business intelligence (dashboard) service.\n• EMR runs big data frameworks such as Spark and Hadoop on clusters.\n• Athena runs SQL queries on data in S3; it does not do ETL by itself.",
    "service": "AWS Glue",
    "source": "X-Q83"
  },
  {
    "id": 538,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to create interactive dashboards and business intelligence reports from its data. Which AWS service should it use?",
    "options": [
      "Amazon QuickSight",
      "AWS Glue",
      "Amazon CloudWatch",
      "Amazon Redshift"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon QuickSight is a serverless business intelligence service for building interactive dashboards and reports, with ML-powered insights.\n\nWhy the others are wrong:\n• CloudWatch dashboards show operational metrics, not business intelligence.\n• Glue prepares data but does not visualize it.\n• Redshift is a data warehouse that can feed QuickSight.",
    "service": "Amazon QuickSight",
    "source": "X-Q84"
  },
  {
    "id": 539,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to run Apache Spark and Hadoop big data processing jobs without managing the cluster software itself. Which AWS service should it use?",
    "options": [
      "Amazon Aurora",
      "Amazon EMR",
      "Amazon ElastiCache",
      "AWS Batch"
    ],
    "answer": [
      1
    ],
    "explanation": "Amazon EMR is a managed big data platform for running frameworks such as Apache Spark, Hadoop, Hive, and Presto.\n\nWhy the others are wrong:\n• Aurora is a relational database.\n• AWS Batch runs general batch jobs, not specifically big data frameworks.\n• ElastiCache is an in-memory cache.",
    "service": "Amazon EMR",
    "source": "X-Q85"
  },
  {
    "id": 540,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS database service is purpose-built for storing and querying highly connected data, such as social networks and fraud detection relationships?",
    "options": [
      "Amazon Neptune",
      "Amazon DynamoDB",
      "Amazon Timestream",
      "Amazon Redshift"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon Neptune is a fully managed graph database, built for highly connected data such as social networks, recommendation engines, and fraud detection.\n\nWhy the others are wrong:\n• DynamoDB is a key-value and document database.\n• Redshift is a data warehouse for analytics.\n• Timestream is a time-series database.",
    "service": "Amazon Neptune",
    "source": "X-Q86"
  },
  {
    "id": 541,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company runs a MongoDB-compatible document database on premises and wants a fully managed alternative on AWS. Which service should it use?",
    "options": [
      "Amazon Keyspaces",
      "Amazon RDS for MySQL",
      "Amazon Neptune",
      "Amazon DocumentDB (with MongoDB compatibility)"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon DocumentDB is a fully managed document database that is compatible with MongoDB APIs.\n\nWhy the others are wrong:\n• Keyspaces is compatible with Apache Cassandra.\n• Neptune is a graph database.\n• RDS for MySQL is relational.",
    "service": "Amazon DocumentDB",
    "source": "X-Q87"
  },
  {
    "id": 542,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS database service is a serverless, fully managed NoSQL key-value database that provides single-digit millisecond performance at any scale?",
    "options": [
      "Amazon Redshift",
      "Amazon Aurora",
      "Amazon RDS for PostgreSQL",
      "Amazon DynamoDB"
    ],
    "answer": [
      3
    ],
    "explanation": "Amazon DynamoDB is a serverless NoSQL key-value and document database with consistent single-digit millisecond performance at any scale. DynamoDB Accelerator (DAX) can add microsecond caching.\n\nWhy the others are wrong:\n• Aurora is a relational database.\n• Redshift is a data warehouse.\n• RDS for PostgreSQL is a relational database.",
    "service": "Amazon DynamoDB",
    "source": "X-Q88"
  },
  {
    "id": 543,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon S3 storage class automatically moves objects between access tiers based on changing access patterns, without retrieval fees or performance impact?",
    "options": [
      "S3 One Zone-Infrequent Access",
      "S3 Standard-Infrequent Access",
      "S3 Intelligent-Tiering",
      "S3 Glacier Flexible Retrieval"
    ],
    "answer": [
      2
    ],
    "explanation": "S3 Intelligent-Tiering monitors access and moves objects between frequent, infrequent, and archive instant access tiers automatically. It has a small monitoring fee per object and no retrieval fees.\n\nWhy the others are wrong:\n• Standard-IA has retrieval fees and does not move objects automatically.\n• Glacier Flexible Retrieval is for archives with retrieval times of minutes to hours.\n• One Zone-IA stores data in one AZ and does not move objects.",
    "service": "Amazon S3 storage classes",
    "source": "X-Q89"
  },
  {
    "id": 544,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company must keep compliance records for 10 years. The records are almost never accessed, and a retrieval time of up to 12 hours is acceptable. Which S3 storage class is the MOST cost-effective?",
    "options": [
      "S3 Glacier Instant Retrieval",
      "S3 Intelligent-Tiering",
      "S3 Standard",
      "S3 Glacier Deep Archive"
    ],
    "answer": [
      3
    ],
    "explanation": "S3 Glacier Deep Archive is the lowest-cost S3 storage class, designed for long-term retention of rarely accessed data, with retrieval within 12 hours (standard) or 48 hours (bulk).\n\nWhy the others are wrong:\n• S3 Standard is for frequently accessed data and costs much more.\n• Glacier Instant Retrieval gives millisecond access but costs more than Deep Archive.\n• Intelligent-Tiering adds monitoring fees and is meant for unknown or changing access patterns.",
    "service": "Amazon S3 storage classes",
    "source": "X-Q90"
  },
  {
    "id": 545,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which feature can automatically move Amazon S3 objects to cheaper storage classes and delete them after a set number of days?",
    "options": [
      "S3 Lifecycle policies",
      "S3 Object Lock",
      "S3 Transfer Acceleration",
      "S3 Versioning"
    ],
    "answer": [
      0
    ],
    "explanation": "S3 Lifecycle configurations define rules to transition objects to other storage classes and to expire (delete) them after a set time.\n\nWhy the others are wrong:\n• Versioning keeps multiple versions of objects.\n• Transfer Acceleration speeds up uploads over long distances.\n• Object Lock prevents objects from being deleted or overwritten for a set period.",
    "service": "S3 Lifecycle",
    "source": "X-Q91"
  },
  {
    "id": 546,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company needs a fully managed Windows file system that supports the SMB protocol and Active Directory integration. Which AWS service should it use?",
    "options": [
      "Amazon FSx for Windows File Server",
      "Amazon S3",
      "Amazon EFS",
      "Amazon EBS"
    ],
    "answer": [
      0
    ],
    "explanation": "Amazon FSx for Windows File Server provides fully managed Windows-native file storage with SMB support and Active Directory integration.\n\nWhy the others are wrong:\n• EFS is a Linux (NFS) file system.\n• S3 is object storage.\n• EBS is block storage attached to one instance (in most cases).",
    "service": "Amazon FSx",
    "source": "X-Q92"
  },
  {
    "id": 547,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service centrally manages and automates backups across AWS services such as Amazon EBS, Amazon RDS, Amazon DynamoDB, and Amazon EFS?",
    "options": [
      "AWS Backup",
      "AWS DataSync",
      "Amazon S3 Glacier",
      "AWS Storage Gateway"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Backup is a fully managed service to centrally set up backup policies and automate backups across many AWS services, including across accounts and Regions.\n\nWhy the others are wrong:\n• Storage Gateway connects on-premises applications to AWS storage.\n• S3 Glacier is a storage class, not a backup management service.\n• DataSync moves data; it does not manage backup schedules.",
    "service": "AWS Backup",
    "source": "X-Q93"
  },
  {
    "id": 548,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to recover its on-premises and cloud servers into AWS quickly after a disaster, with a recovery point objective (RPO) of seconds. Which service should it use?",
    "options": [
      "AWS Elastic Disaster Recovery",
      "AWS Snowball Edge",
      "Amazon S3 Cross-Region Replication",
      "AWS Backup"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Elastic Disaster Recovery (AWS DRS) continuously replicates servers into a low-cost staging area in AWS, giving RPOs of seconds and RTOs of minutes.\n\nWhy the others are wrong:\n• AWS Backup takes point-in-time backups, so the RPO is longer.\n• S3 Cross-Region Replication copies objects, not whole servers.\n• Snowball Edge moves data offline.",
    "service": "AWS Elastic Disaster Recovery",
    "source": "X-Q94"
  },
  {
    "id": 549,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which disaster recovery strategy keeps a scaled-down but fully functional copy of the production environment always running in another Region?",
    "options": [
      "Pilot light",
      "Backup and restore",
      "Warm standby",
      "Multi-site active/active"
    ],
    "answer": [
      2
    ],
    "explanation": "Warm standby runs a smaller but fully working copy of the environment at all times. During a disaster, it is scaled up to handle production load.\n\nWhy the others are wrong:\n• Backup and restore keeps only backups, so recovery is slowest.\n• Pilot light keeps only core components (such as the database) running.\n• Multi-site active/active runs full production capacity in more than one Region.",
    "service": "Disaster recovery strategies",
    "source": "X-Q95"
  },
  {
    "id": 550,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which type of Elastic Load Balancer is best for routing HTTP and HTTPS traffic based on the URL path or host name?",
    "options": [
      "Classic Load Balancer",
      "Network Load Balancer",
      "Application Load Balancer",
      "Gateway Load Balancer"
    ],
    "answer": [
      2
    ],
    "explanation": "An Application Load Balancer works at layer 7 and can route requests by path, host name, headers, and query strings.\n\nWhy the others are wrong:\n• Network Load Balancer works at layer 4 (TCP/UDP) for very high performance.\n• Gateway Load Balancer is for third-party virtual appliances such as firewalls.\n• Classic Load Balancer is the previous generation and lacks advanced routing.",
    "service": "Elastic Load Balancing",
    "source": "X-Q96"
  },
  {
    "id": 551,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon Route 53 routing policy sends users to the AWS Region that gives them the lowest network latency?",
    "options": [
      "Simple routing",
      "Failover routing",
      "Weighted routing",
      "Latency-based routing"
    ],
    "answer": [
      3
    ],
    "explanation": "Latency-based routing sends each user to the Region with the lowest latency for them.\n\nWhy the others are wrong:\n• Simple routing returns one resource without logic.\n• Weighted routing splits traffic by set percentages.\n• Failover routing sends traffic to a backup when the primary is unhealthy.",
    "service": "Amazon Route 53",
    "source": "X-Q97"
  },
  {
    "id": 552,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which component allows instances in a private subnet to start outbound connections to the internet while blocking inbound connections started from the internet?",
    "options": [
      "VPC peering",
      "Virtual private gateway",
      "Internet gateway",
      "NAT gateway"
    ],
    "answer": [
      3
    ],
    "explanation": "A NAT gateway in a public subnet lets instances in private subnets reach the internet (for example, for updates) while blocking connections started from the internet.\n\nWhy the others are wrong:\n• An internet gateway allows two-way traffic for resources with public IPs.\n• A virtual private gateway is the AWS side of a VPN connection.\n• VPC peering connects two VPCs.",
    "service": "Amazon VPC",
    "source": "X-Q98"
  },
  {
    "id": 553,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service lets you define and provision infrastructure using familiar programming languages such as TypeScript and Python?",
    "options": [
      "AWS Trusted Advisor",
      "AWS OpsWorks",
      "AWS Cloud Development Kit (AWS CDK)",
      "AWS Config"
    ],
    "answer": [
      2
    ],
    "explanation": "The AWS CDK is an open-source framework for defining cloud infrastructure in programming languages. It produces AWS CloudFormation templates that are then deployed.\n\nWhy the others are wrong:\n• AWS Config tracks resource configurations.\n• OpsWorks was a Chef/Puppet configuration service and has reached end of life.\n• Trusted Advisor gives best-practice recommendations.",
    "service": "AWS CDK",
    "source": "X-Q99"
  },
  {
    "id": 554,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS Systems Manager capability lets administrators connect to Amazon EC2 instances through a browser or the CLI without opening inbound SSH ports or managing SSH keys?",
    "options": [
      "Run Command",
      "Parameter Store",
      "Session Manager",
      "Patch Manager"
    ],
    "answer": [
      2
    ],
    "explanation": "Session Manager provides secure, audited shell access to instances without open inbound ports, bastion hosts, or SSH keys.\n\nWhy the others are wrong:\n• Parameter Store stores configuration data and secrets.\n• Patch Manager automates patching.\n• Run Command runs commands remotely but does not open interactive sessions.",
    "service": "AWS Systems Manager",
    "source": "X-Q100"
  },
  {
    "id": 555,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to analyze its Amazon EC2 instances and get recommendations to choose better-sized instance types based on actual usage. Which AWS service should it use?",
    "options": [
      "AWS Compute Optimizer",
      "Amazon Inspector",
      "AWS Config",
      "AWS Health Dashboard"
    ],
    "answer": [
      0
    ],
    "explanation": "AWS Compute Optimizer uses machine learning on CloudWatch metrics to recommend optimal resources for EC2 instances, Auto Scaling groups, EBS volumes, Lambda functions, and more.\n\nWhy the others are wrong:\n• Inspector scans for vulnerabilities.\n• AWS Config tracks configuration changes.\n• The Health Dashboard shows AWS events.",
    "service": "AWS Compute Optimizer",
    "source": "X-Q101"
  },
  {
    "id": 556,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which Amazon EC2 instance family is BEST suited for memory-intensive workloads such as large in-memory databases?",
    "options": [
      "Memory optimized (R and X families)",
      "Accelerated computing (P family)",
      "Storage optimized (I family)",
      "Compute optimized (C family)"
    ],
    "answer": [
      0
    ],
    "explanation": "Memory optimized instances (such as R and X) give fast performance for workloads that process large data sets in memory.\n\nWhy the others are wrong:\n• Compute optimized instances are for CPU-intensive work.\n• Storage optimized instances are for high, sequential read/write to local storage.\n• Accelerated computing instances use GPUs or other accelerators.",
    "service": "Amazon EC2 instance types",
    "source": "X-Q102"
  },
  {
    "id": 557,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "A company wants to run containerized web applications from source code or a container image, with load balancing and scaling handled automatically, and no infrastructure to configure. Which service is the SIMPLEST option?",
    "options": [
      "AWS Outposts",
      "Amazon EC2",
      "Amazon EKS on EC2",
      "AWS App Runner"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS App Runner is a fully managed service that builds and runs web applications and APIs from source code or a container image, with load balancing, scaling, and TLS included.\n\nWhy the others are wrong:\n• EKS on EC2 needs cluster and node management.\n• EC2 requires managing servers.\n• Outposts is on-premises infrastructure.",
    "service": "AWS App Runner",
    "source": "X-Q103"
  },
  {
    "id": 558,
    "domain": "Cloud Technology and Services",
    "type": "single",
    "question": "Which AWS service helps you monitor resources and applications by collecting metrics and logs and setting alarms?",
    "options": [
      "AWS Artifact",
      "AWS CloudTrail",
      "Amazon CloudWatch",
      "AWS Trusted Advisor"
    ],
    "answer": [
      2
    ],
    "explanation": "Amazon CloudWatch collects metrics, logs, and events, and lets you set alarms and dashboards for AWS resources and applications.\n\nWhy the others are wrong:\n• CloudTrail records API activity.\n• Artifact provides compliance reports.\n• Trusted Advisor gives best-practice checks.",
    "service": "Amazon CloudWatch",
    "source": "X-Q104"
  },
  {
    "id": 559,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company has steady compute use spread across Amazon EC2, AWS Fargate, and AWS Lambda, and the instance families it uses change often. Which pricing option gives the most savings with the most flexibility?",
    "options": [
      "Spot Instances",
      "Compute Savings Plans",
      "EC2 Instance Savings Plans",
      "Standard Reserved Instances"
    ],
    "answer": [
      1
    ],
    "explanation": "Compute Savings Plans give up to 66% off in exchange for a 1- or 3-year commitment to a dollar-per-hour spend. They apply automatically across EC2 (any family, size, Region, OS), Fargate, and Lambda.\n\nWhy the others are wrong:\n• EC2 Instance Savings Plans give more savings but are tied to one instance family in one Region and do not cover Fargate or Lambda.\n• Standard Reserved Instances are tied to specific instance attributes and cover only EC2.\n• Spot Instances can be interrupted, so they do not suit steady workloads.",
    "service": "Savings Plans",
    "source": "X-Q105"
  },
  {
    "id": 560,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS Support plan is the LOWEST-cost plan that includes a designated pool of Technical Account Managers (TAMs) and a 30-minute response time for business-critical system down cases?",
    "options": [
      "Enterprise",
      "Enterprise On-Ramp",
      "Developer",
      "Business"
    ],
    "answer": [
      1
    ],
    "explanation": "Enterprise On-Ramp includes a pool of Technical Account Managers and a 30-minute response time for business-critical system down cases. The Enterprise plan has a designated TAM and a 15-minute response time.\n\nWhy the others are wrong:\n• Business has no TAM; its fastest response is 1 hour for production system down.\n• Enterprise also includes these features but costs more.\n• Developer has only business-hours email support.",
    "service": "AWS Support plans",
    "source": "X-Q106"
  },
  {
    "id": 561,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS Support plan is the lowest-cost plan that gives 24/7 phone, email, and chat access to Cloud Support Engineers and all AWS Trusted Advisor checks?",
    "options": [
      "Basic",
      "Enterprise",
      "Business",
      "Developer"
    ],
    "answer": [
      2
    ],
    "explanation": "The Business plan is the lowest tier with 24/7 phone, email, and chat support from engineers and the full set of Trusted Advisor checks.\n\nWhy the others are wrong:\n• Basic has no technical support cases.\n• Developer has business-hours email support only.\n• Enterprise also has this, but costs more.",
    "service": "AWS Support plans",
    "source": "X-Q107"
  },
  {
    "id": 562,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service sends an alert when unusual spending is detected, using machine learning to learn normal spending patterns?",
    "options": [
      "AWS Cost and Usage Report",
      "AWS Pricing Calculator",
      "AWS Cost Anomaly Detection",
      "AWS Budgets"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Cost Anomaly Detection uses machine learning to learn your spending patterns and alerts you when unusual spending happens, with a root cause analysis.\n\nWhy the others are wrong:\n• AWS Budgets alerts when costs pass thresholds that you set, not on unusual patterns.\n• The Pricing Calculator estimates costs before use.\n• The Cost and Usage Report gives detailed usage data but no alerts.",
    "service": "AWS Cost Anomaly Detection",
    "source": "X-Q108"
  },
  {
    "id": 563,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company wants to estimate the monthly cost of a new architecture before it deploys anything on AWS. Which tool should it use?",
    "options": [
      "AWS Billing Conductor",
      "AWS Budgets",
      "AWS Cost Explorer",
      "AWS Pricing Calculator"
    ],
    "answer": [
      3
    ],
    "explanation": "The AWS Pricing Calculator lets you model services and configurations and estimate their cost before building them.\n\nWhy the others are wrong:\n• Cost Explorer analyzes past and current spending, and forecasts based on existing use.\n• Budgets tracks spending against limits.\n• Billing Conductor creates custom billing views for showback and chargeback.",
    "service": "AWS Pricing Calculator",
    "source": "X-Q109"
  },
  {
    "id": 564,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS tool lets you view and analyze your costs and usage over the last 13 months with graphs, and forecast spending for the coming months?",
    "options": [
      "AWS Pricing Calculator",
      "AWS Trusted Advisor",
      "AWS Artifact",
      "AWS Cost Explorer"
    ],
    "answer": [
      3
    ],
    "explanation": "AWS Cost Explorer shows cost and usage history (up to 13 months, or longer with multi-year data turned on), filters and groups data, and forecasts future spending.\n\nWhy the others are wrong:\n• The Pricing Calculator estimates costs for planned workloads.\n• Artifact provides compliance reports.\n• Trusted Advisor gives cost-saving recommendations but not historic cost analysis.",
    "service": "AWS Cost Explorer",
    "source": "X-Q110"
  },
  {
    "id": 565,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which statements about AWS data transfer pricing are correct?",
    "options": [
      "Outbound data transfer from AWS to the internet is generally charged",
      "All data transfer between AWS Regions is free",
      "Inbound data transfer from the internet to AWS is generally free",
      "Outbound data transfer is always free for the first 10 PB each month",
      "Data transfer is always charged at the same price in every Region"
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "In general, data transfer into AWS from the internet is free, and data transfer out to the internet is charged per GB (with a small free amount each month). Transfer between Regions is also charged.\n\nWhy the others are wrong:\n• Data transfer between Regions is charged.\n• Prices differ between Regions.\n• There is a small monthly free allowance for data out, not 10 PB.",
    "service": "Data transfer pricing",
    "source": "X-Q111"
  },
  {
    "id": 566,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A new AWS customer wants to try Amazon EC2 and other services at no cost. Which program gives free trials, 12-month free offers, and always-free offers for many services?",
    "options": [
      "AWS Marketplace",
      "AWS Free Tier",
      "AWS Enterprise Support",
      "AWS Activate"
    ],
    "answer": [
      1
    ],
    "explanation": "The AWS Free Tier includes short-term free trials, 12-month free offers for new accounts (on older accounts), and always-free offers such as 1 million AWS Lambda requests each month. Newer accounts get Free Tier credits.\n\nWhy the others are wrong:\n• AWS Activate gives credits and resources for startups.\n• Marketplace sells third-party software.\n• Enterprise Support is a paid support plan.",
    "service": "AWS Free Tier",
    "source": "X-Q112"
  },
  {
    "id": 567,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS resource is a community-driven question-and-answer service where users can get expert answers to technical questions about AWS?",
    "options": [
      "AWS Artifact",
      "AWS re:Post",
      "AWS Marketplace",
      "AWS Health Dashboard"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS re:Post is a community Q&A service, with answers from the community, AWS experts, and AWS Partners. It replaced the AWS Forums.\n\nWhy the others are wrong:\n• Artifact provides compliance reports.\n• The Health Dashboard shows service events.\n• Marketplace sells third-party software.",
    "service": "AWS re:Post",
    "source": "X-Q113"
  },
  {
    "id": 568,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company wants to find an AWS Partner that has validated experience with migrations to help it move to AWS. Which resource should it use?",
    "options": [
      "AWS Organizations",
      "AWS Trusted Advisor",
      "AWS Personal Health Dashboard",
      "AWS Partner Solutions Finder (AWS Partner Network)"
    ],
    "answer": [
      3
    ],
    "explanation": "The AWS Partner Network (APN) and its Partner Solutions Finder help customers find AWS Partners, including those with AWS Competencies such as Migration.\n\nWhy the others are wrong:\n• Trusted Advisor gives best-practice checks.\n• The Health Dashboard shows service events.\n• Organizations manages multiple accounts.",
    "service": "AWS Partner Network",
    "source": "X-Q114"
  },
  {
    "id": 569,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company with many AWS accounts wants to get one bill and share volume pricing discounts and Reserved Instance discounts across its accounts. Which feature should it use?",
    "options": [
      "AWS Budgets",
      "AWS Cost Explorer",
      "Cost allocation tags",
      "Consolidated billing in AWS Organizations"
    ],
    "answer": [
      3
    ],
    "explanation": "Consolidated billing in AWS Organizations combines usage from all member accounts into one bill. Combined usage can reach volume discount tiers sooner, and RI and Savings Plans discounts can be shared.\n\nWhy the others are wrong:\n• Cost Explorer analyzes costs but does not combine bills.\n• Budgets sets spending alerts.\n• Cost allocation tags categorize costs but do not combine bills.",
    "service": "Consolidated billing",
    "source": "X-Q115"
  },
  {
    "id": 570,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which tool shows a company's current AWS Health events, such as scheduled maintenance or service issues that might affect its resources?",
    "options": [
      "AWS Health Dashboard (your account health)",
      "Amazon CloudWatch",
      "AWS Trusted Advisor",
      "AWS Config"
    ],
    "answer": [
      0
    ],
    "explanation": "The AWS Health Dashboard shows the general status of AWS services and personalized information about events that affect your account, such as scheduled maintenance.\n\nWhy the others are wrong:\n• CloudWatch monitors your own metrics and logs.\n• Trusted Advisor checks for best practices.\n• AWS Config tracks resource configuration.",
    "service": "AWS Health Dashboard",
    "source": "X-Q116"
  },
  {
    "id": 571,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which statement about Amazon EC2 Spot Instances is correct?",
    "options": [
      "They can be interrupted by AWS with a two-minute warning when capacity is needed",
      "They are the most expensive EC2 option",
      "They are guaranteed never to be stopped",
      "They need a one- or three-year commitment"
    ],
    "answer": [
      0
    ],
    "explanation": "Spot Instances use spare EC2 capacity at up to 90% off On-Demand prices. AWS can reclaim them with a two-minute interruption notice, so they suit fault-tolerant, flexible workloads.\n\nWhy the others are wrong:\n• Spot needs no commitment.\n• Spot is usually the cheapest option.\n• Spot Instances can be interrupted.",
    "service": "Spot Instances",
    "source": "X-Q117"
  },
  {
    "id": 572,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company wants to make sure it can always launch a specific number of EC2 instances in a specific Availability Zone, without a long-term commitment. Which option should it use?",
    "options": [
      "On-Demand Capacity Reservations",
      "Dedicated Hosts",
      "Compute Savings Plans",
      "Spot Instances"
    ],
    "answer": [
      0
    ],
    "explanation": "On-Demand Capacity Reservations reserve EC2 capacity in a specific AZ for any duration. They can be combined with Savings Plans or Regional RIs for a discount.\n\nWhy the others are wrong:\n• Spot Instances are not guaranteed.\n• Savings Plans give a discount but do not reserve capacity.\n• Dedicated Hosts are physical servers for licensing and compliance needs.",
    "service": "Capacity Reservations",
    "source": "X-Q118"
  },
  {
    "id": 573,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company is required by its software license terms to use its existing per-socket server licenses on AWS. Which EC2 option should it use?",
    "options": [
      "AWS Lambda",
      "Spot Instances",
      "Shared tenancy On-Demand Instances",
      "Dedicated Hosts"
    ],
    "answer": [
      3
    ],
    "explanation": "Dedicated Hosts are physical servers dedicated to you, with visibility into sockets and physical cores, so you can use existing server-bound licenses (BYOL).\n\nWhy the others are wrong:\n• Spot Instances run on shared hardware without socket visibility.\n• Shared tenancy does not give socket or core visibility.\n• Lambda is serverless; there are no servers to license.",
    "service": "EC2 Dedicated Hosts",
    "source": "X-Q119"
  },
  {
    "id": 574,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which of the following are categories of checks in AWS Trusted Advisor?",
    "options": [
      "Employee training",
      "Marketing analytics",
      "Code quality",
      "Cost optimization",
      "Fault tolerance"
    ],
    "answer": [
      3,
      4
    ],
    "explanation": "Trusted Advisor checks cover cost optimization, performance, security, fault tolerance, service limits (quotas), and operational excellence.\n\nWhy the others are wrong:\n• Trusted Advisor does not review application code quality.\n• Training is not a Trusted Advisor check.\n• Marketing analytics is not a Trusted Advisor check.",
    "service": "AWS Trusted Advisor",
    "source": "X-Q120"
  },
  {
    "id": 575,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which feature of AWS Budgets can automatically take an action, such as applying an IAM policy or stopping EC2 instances, when a budget threshold is passed?",
    "options": [
      "Cost allocation tags",
      "AWS Cost and Usage Report",
      "Savings Plans",
      "Budget actions"
    ],
    "answer": [
      3
    ],
    "explanation": "Budget actions can run automatically or after approval when a budget passes a threshold, for example by applying an IAM or SCP policy, or stopping EC2 or RDS instances.\n\nWhy the others are wrong:\n• Cost allocation tags categorize costs.\n• The Cost and Usage Report gives detailed data but takes no action.\n• Savings Plans are a pricing model.",
    "service": "AWS Budgets",
    "source": "X-Q121"
  },
  {
    "id": 576,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS offering gives the customer the most detailed billing data, delivered as files to an Amazon S3 bucket, for analysis with tools such as Amazon Athena?",
    "options": [
      "AWS Pricing Calculator",
      "AWS Budgets",
      "AWS Cost and Usage Report (now AWS Data Exports)",
      "AWS Trusted Advisor"
    ],
    "answer": [
      2
    ],
    "explanation": "The AWS Cost and Usage Report (CUR), now delivered through AWS Data Exports, gives the most detailed cost and usage data, written to S3 and queryable with Athena, Redshift, or QuickSight.\n\nWhy the others are wrong:\n• Budgets tracks spending against limits.\n• The Pricing Calculator estimates costs for planned use.\n• Trusted Advisor gives recommendations.",
    "service": "AWS Cost and Usage Report",
    "source": "X-Q122"
  },
  {
    "id": 577,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS Support feature helps Enterprise Support customers plan for and handle large events, such as product launches or migrations, with architecture and scaling guidance?",
    "options": [
      "AWS re:Post",
      "AWS Health Dashboard",
      "AWS Marketplace",
      "Infrastructure Event Management (IEM)"
    ],
    "answer": [
      3
    ],
    "explanation": "Infrastructure Event Management gives architecture and scaling guidance and real-time operational support for planned events. It is included in Enterprise and Enterprise On-Ramp, and can be bought with Business support.\n\nWhy the others are wrong:\n• The Health Dashboard shows AWS events.\n• re:Post is a community Q&A service.\n• Marketplace sells third-party software.",
    "service": "AWS Support plans",
    "source": "X-Q123"
  },
  {
    "id": 578,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which AWS service lets a company find, buy, and deploy third-party software, such as security tools and data products, with billing through its AWS account?",
    "options": [
      "AWS Artifact",
      "AWS Partner Network",
      "AWS Marketplace",
      "AWS Service Catalog"
    ],
    "answer": [
      2
    ],
    "explanation": "AWS Marketplace is a digital catalog of third-party software, data, and services that can be bought with pay-as-you-go or contract pricing and billed through AWS.\n\nWhy the others are wrong:\n• Service Catalog manages a company's own approved products.\n• The Partner Network is a program for partners, not a store.\n• Artifact provides compliance reports.",
    "service": "AWS Marketplace",
    "source": "X-Q124"
  },
  {
    "id": 579,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "A company wants to give each business unit its own cost view and show back AWS costs using custom rates, without changing the actual AWS bill. Which service should it use?",
    "options": [
      "AWS Compute Optimizer",
      "AWS Billing Conductor",
      "AWS Marketplace",
      "AWS Pricing Calculator"
    ],
    "answer": [
      1
    ],
    "explanation": "AWS Billing Conductor lets you create custom pricing and billing views (pro forma bills) for groups of accounts, for showback and chargeback.\n\nWhy the others are wrong:\n• The Pricing Calculator estimates planned costs.\n• Compute Optimizer recommends resource sizes.\n• Marketplace sells third-party software.",
    "service": "AWS Billing Conductor",
    "source": "X-Q125"
  },
  {
    "id": 580,
    "domain": "Billing, Pricing, and Support",
    "type": "multiple",
    "question": "Which AWS Support plans include a Technical Account Manager (TAM)?",
    "options": [
      "Enterprise",
      "Enterprise On-Ramp",
      "Basic",
      "Developer",
      "Business"
    ],
    "answer": [
      0,
      1
    ],
    "explanation": "Enterprise includes a designated TAM, and Enterprise On-Ramp includes access to a pool of TAMs.\n\nWhy the others are wrong:\n• Business has no TAM.\n• Developer has no TAM.\n• Basic has no TAM.",
    "service": "AWS Support plans",
    "source": "X-Q126"
  },
  {
    "id": 581,
    "domain": "Billing, Pricing, and Support",
    "type": "single",
    "question": "Which statement BEST describes the AWS pay-as-you-go pricing model?",
    "options": [
      "Customers pay the same monthly fee regardless of use",
      "Customers must pay a large fee before using any service",
      "Customers pay for the resources they use, with no long-term contracts or upfront commitments required",
      "Customers can only pay with a three-year contract"
    ],
    "answer": [
      2
    ],
    "explanation": "With pay-as-you-go, you pay only for what you use, when you use it, with no upfront commitment required. Discounts are available if you choose to commit (Savings Plans, RIs).\n\nWhy the others are wrong:\n• No upfront fee is required.\n• Charges depend on actual use.\n• Commitments are optional, not required.",
    "service": "Pay-as-you-go",
    "source": "X-Q127"
  }
];

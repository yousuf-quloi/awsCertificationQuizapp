/*
 * CLF-C02 practice question bank.
 * Every question here is ORIGINAL, written from the public CLF-C02 exam guide.
 * None of them are real exam questions or come from exam-dump sites.
 *
 * Format (one object per question):
 *   id          unique number, numbered continuously
 *   domain      "Cloud Concepts" | "Security and Compliance" |
 *               "Cloud Technology and Services" | "Billing, Pricing, and Support"
 *   type        "single" or "multiple"
 *   question    the question stem (the app adds the "Choose TWO" badge itself)
 *   options     4 options for single, 5 for multiple
 *   answer      zero-based indexes of the correct options
 *   explanation why the answer is right and why each distractor is wrong
 *   service     related AWS service or concept
 *
 * To add a batch: paste the new objects before the closing "];" at the bottom.
 */
const QUESTIONS = [
  // ===================== Batch 1 (questions 1-50) =====================
  {
    id: 1,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company wants to deploy a web application that keeps running if an entire data center fails. The application must stay in one geographic area so that latency between its components stays low. What should the company use?",
    options: [
      "Multiple edge locations in the same city",
      "Multiple Availability Zones within a single AWS Region",
      "Multiple EC2 instances inside a single Availability Zone",
      "A single AWS Local Zone"
    ],
    answer: [1],
    explanation: "An Availability Zone (AZ) is one or more discrete data centers with redundant power, networking, and connectivity. The AZs in a Region are physically separated from each other but connected by high-bandwidth, low-latency links, so spreading an application across several AZs protects it from the failure of one data center while keeping latency low.\n\nWhy the others are wrong:\n• Edge locations are used by services such as Amazon CloudFront and Route 53 to serve content and DNS close to users. You do not run application servers on them.\n• Several instances in one AZ do not survive the loss of that AZ.\n• A Local Zone places compute close to a specific metro area for low latency. On its own it is a single location, so it does not give you data-center-level redundancy.",
    service: "AWS Global Infrastructure (Regions and Availability Zones)"
  },
  {
    id: 2,
    domain: "Security and Compliance",
    type: "single",
    question: "A company runs its application on Amazon EC2 instances. According to the AWS shared responsibility model, which task is the company responsible for?",
    options: [
      "Maintaining the physical servers that host the instances",
      "Securing the virtualization layer that isolates instances from each other",
      "Patching and updating the guest operating system on the instances",
      "Destroying failed storage devices in AWS data centers"
    ],
    answer: [2],
    explanation: "Amazon EC2 is infrastructure as a service (IaaS), so the customer controls and secures everything from the guest operating system up: OS patches, installed software, the application, security group rules, and data. AWS is responsible for security OF the cloud, and the customer is responsible for security IN the cloud.\n\nWhy the others are wrong:\n• The physical servers, the virtualization (hypervisor) layer, and the decommissioning of storage media are all part of the infrastructure that AWS secures and operates. Customers never have access to them.",
    service: "AWS shared responsibility model"
  },
  {
    id: 3,
    domain: "Cloud Concepts",
    type: "single",
    question: "A startup does not want to spend a large amount of money up front on servers before it knows how popular its product will be. It wants to pay only for the computing resources it actually uses each month. Which advantage of cloud computing does this describe?",
    options: [
      "Benefit from massive economies of scale",
      "Trade fixed expense for variable expense",
      "Go global in minutes",
      "Increase speed and agility"
    ],
    answer: [1],
    explanation: "Trading fixed (capital) expense for variable expense means that, instead of investing heavily in data centers and servers before you know how you will use them, you pay only when you consume computing resources and only for how much you consume.\n\nWhy the others are wrong:\n• Economies of scale means AWS combines the usage of hundreds of thousands of customers, which lets it lower pay-as-you-go prices. It is about lower unit prices, not about avoiding up-front spending.\n• Going global in minutes means deploying in AWS Regions around the world with a few clicks.\n• Speed and agility means new resources are available in minutes, which lowers the cost and time of experimenting.",
    service: "Six advantages of cloud computing"
  },
  {
    id: 4,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A media company stores images and videos in Amazon S3 and serves them to viewers around the world. Viewers far from the bucket's Region report slow load times. Which AWS service will reduce latency by caching the content closer to the viewers?",
    options: [
      "Amazon CloudFront",
      "AWS Global Accelerator",
      "Amazon Route 53",
      "AWS Direct Connect"
    ],
    answer: [0],
    explanation: "Amazon CloudFront is a content delivery network (CDN). It caches copies of content at a global network of edge locations, so viewers are served from a nearby location instead of from the origin Region. Amazon S3 is a common CloudFront origin.\n\nWhy the others are wrong:\n• AWS Global Accelerator routes TCP and UDP traffic over the AWS global network through static anycast IP addresses to improve performance and availability, but it does not cache content.\n• Amazon Route 53 is a DNS service. It can route users to an endpoint, but it does not store or serve content.\n• AWS Direct Connect is a dedicated private network link between an on-premises site and AWS. It does not help viewers on the internet.",
    service: "Amazon CloudFront"
  },
  {
    id: 5,
    domain: "Security and Compliance",
    type: "single",
    question: "A company is moving its database from a self-managed server to Amazon RDS. Under the AWS shared responsibility model, which task becomes the responsibility of AWS?",
    options: [
      "Creating database users and granting them permissions",
      "Patching the database engine software and the underlying operating system",
      "Configuring the security group rules that control access to the database",
      "Deciding whether to encrypt the data at rest"
    ],
    answer: [1],
    explanation: "Amazon RDS is a managed service. AWS provisions the infrastructure and handles operating system and database engine patching (during a maintenance window that the customer can choose), automated backups, and hardware failures.\n\nWhy the others are wrong:\n• Managing database users and their permissions is still the customer's job.\n• Security groups are network access controls that the customer configures.\n• The customer decides whether and how to encrypt data (for example, by enabling encryption with AWS KMS). Protecting customer data is always the customer's responsibility.",
    service: "Amazon RDS / shared responsibility model"
  },
  {
    id: 6,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A company runs nightly image-processing batch jobs. The jobs are fault tolerant, save their progress often, and can be stopped and restarted without problems. Which Amazon EC2 purchasing option will run these jobs at the LOWEST cost?",
    options: [
      "On-Demand Instances",
      "Dedicated Hosts",
      "Reserved Instances with a 3-year term",
      "Spot Instances"
    ],
    answer: [3],
    explanation: "Spot Instances use spare EC2 capacity at discounts of up to 90% compared with On-Demand prices. AWS can reclaim them with a two-minute warning, so they suit workloads that are fault tolerant, flexible, and can be interrupted, such as batch processing, CI/CD jobs, and big data analytics.\n\nWhy the others are wrong:\n• On-Demand Instances cost the most per hour. They suit short-term or unpredictable workloads that cannot be interrupted.\n• Dedicated Hosts are physical servers dedicated to one customer, used for licensing or compliance needs. They are the most expensive option.\n• Reserved Instances give a discount for steady, always-on usage over a 1- or 3-year term. A nightly job does not use the capacity all day, and Spot is still cheaper for work that can be interrupted.",
    service: "Amazon EC2 Spot Instances"
  },
  {
    id: 7,
    domain: "Cloud Concepts",
    type: "single",
    question: "A retailer buys enough on-premises servers to handle its peak holiday traffic. For the rest of the year, most of those servers sit idle. Which advantage of the AWS Cloud addresses this problem MOST directly?",
    options: [
      "Stop guessing capacity",
      "Stop spending money running and maintaining data centers",
      "Go global in minutes",
      "Benefit from massive economies of scale"
    ],
    answer: [0],
    explanation: "When you guess capacity in advance, you often end up with expensive idle resources or not enough capacity. In the cloud you can scale up and down as demand changes (for example, with Auto Scaling), so you no longer have to buy for peak load.\n\nWhy the others are wrong:\n• 'Stop spending money running and maintaining data centers' means letting your staff focus on customers and projects instead of racking, stacking, and powering servers.\n• 'Go global in minutes' is about deploying to Regions around the world quickly.\n• Economies of scale lower the price per unit, but they do not fix over-provisioning.",
    service: "Six advantages of cloud computing"
  },
  {
    id: 8,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company wants to generate a thumbnail every time an image is uploaded to an Amazon S3 bucket. The company does not want to provision or manage servers and wants to pay only for the compute time used while the code runs. Which service should it use?",
    options: [
      "Amazon EC2 with Auto Scaling",
      "Amazon Lightsail",
      "AWS Lambda",
      "AWS Elastic Beanstalk"
    ],
    answer: [2],
    explanation: "AWS Lambda is a serverless, event-driven compute service. An S3 upload event can invoke a Lambda function directly. You pay only for the number of requests and the compute time used (billed by the millisecond), and there are no servers to manage.\n\nWhy the others are wrong:\n• EC2 with Auto Scaling still means managing instances and paying for them while they run, even when they are idle.\n• Amazon Lightsail offers simple virtual private servers for a fixed monthly price. It is not event driven.\n• AWS Elastic Beanstalk deploys and manages web applications on EC2 instances for you, but those instances still run, and cost money, all the time.",
    service: "AWS Lambda"
  },
  {
    id: 9,
    domain: "Security and Compliance",
    type: "single",
    question: "A company has just created a new AWS account. What does AWS recommend the company do with the account's root user?",
    options: [
      "Create access keys for the root user so that automation scripts can use it",
      "Enable MFA on the root user and use it only for the few tasks that require root user credentials",
      "Share the root user password with the operations team for emergencies",
      "Delete the root user after creating an IAM administrator user"
    ],
    answer: [1],
    explanation: "The root user has complete, unrestricted access to the account. AWS recommends protecting it with a strong password and multi-factor authentication (MFA), not creating access keys for it, and using it only for tasks that require it, such as changing account settings or closing the account. For everyday work, use IAM Identity Center users or IAM roles with least-privilege permissions.\n\nWhy the others are wrong:\n• Root access keys are a major risk. If they leak, an attacker has full control of the account.\n• Sharing root credentials removes accountability and makes a compromise more likely.\n• The root user of a standalone account cannot be deleted. It can only be secured.",
    service: "AWS IAM (root user best practices)"
  },
  {
    id: 10,
    domain: "Cloud Technology and Services",
    type: "multiple",
    question: "A company is choosing an AWS Region for a new customer-facing application. Which factors should the company consider?",
    options: [
      "The AWS Support plan the account is subscribed to",
      "Data residency and other compliance requirements",
      "The number of IAM users in the account",
      "Proximity to the application's end users",
      "The number of AWS accounts in the company's organization"
    ],
    answer: [1, 3],
    explanation: "AWS suggests four main factors when choosing a Region: compliance with data governance and legal requirements (for example, data must stay in a specific country), proximity to customers (lower latency), which services and features are available in the Region, and pricing, which varies by Region.\n\nWhy the others are wrong:\n• The Support plan applies to the whole account, whichever Regions you use.\n• IAM is a global service, so the number of IAM users has nothing to do with the Region.\n• The number of accounts in an organization does not affect Region selection.",
    service: "AWS Regions"
  },
  {
    id: 11,
    domain: "Security and Compliance",
    type: "single",
    question: "An application running on an Amazon EC2 instance needs to read objects from an Amazon S3 bucket. What is the MOST secure way to grant the application this access?",
    options: [
      "Create an IAM user for the application and store its access keys in the application's configuration file",
      "Add a bucket policy that allows read access from the instance's public IP address",
      "Add the EC2 instance to an IAM group that has S3 read permissions",
      "Attach an IAM role with the required S3 permissions to the instance through an instance profile"
    ],
    answer: [3],
    explanation: "An IAM role attached to an instance (through an instance profile) gives the application temporary credentials that AWS rotates automatically. No long-term secrets are stored on the server, and the role's policy can grant least-privilege access to just that bucket.\n\nWhy the others are wrong:\n• Long-term access keys in a configuration file can leak through source control, backups, or a compromised server, and they have to be rotated by hand.\n• Public IP addresses can change, IP-based rules are harder to manage, and the instance would have to reach S3 over the internet.\n• IAM groups can contain only IAM users. You cannot add an EC2 instance to a group.",
    service: "AWS IAM roles"
  },
  {
    id: 12,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company wants its workloads to recover automatically from infrastructure failures and to keep performing their intended function correctly and consistently. Which pillar of the AWS Well-Architected Framework focuses on this goal?",
    options: [
      "Performance efficiency",
      "Operational excellence",
      "Reliability",
      "Cost optimization"
    ],
    answer: [2],
    explanation: "The reliability pillar covers a workload's ability to perform its intended function correctly and consistently. Its design principles include recovering automatically from failure, testing recovery procedures, scaling horizontally to increase availability, no longer guessing capacity, and managing change through automation.\n\nWhy the others are wrong:\n• Performance efficiency is about using computing resources efficiently to meet requirements, for example by choosing the right instance types or using serverless architectures.\n• Operational excellence is about running and monitoring systems and continuously improving processes and procedures.\n• Cost optimization is about avoiding unnecessary costs.",
    service: "AWS Well-Architected Framework"
  },
  {
    id: 13,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A development team packages its microservices as Docker containers. It wants to run them on Amazon ECS without provisioning, patching, or scaling any EC2 instances. Which AWS service should the team use?",
    options: [
      "Amazon Elastic Container Registry (Amazon ECR)",
      "Amazon EC2 Auto Scaling",
      "AWS Outposts",
      "AWS Fargate"
    ],
    answer: [3],
    explanation: "AWS Fargate is a serverless compute engine for containers that works with both Amazon ECS and Amazon EKS. You define the CPU and memory for each task or pod, and AWS runs the containers without you managing any servers.\n\nWhy the others are wrong:\n• Amazon ECR is a registry for storing and versioning container images. It does not run containers.\n• EC2 Auto Scaling adds and removes EC2 instances, but you still manage those instances.\n• AWS Outposts brings AWS infrastructure into your own data center. It does not remove server management.",
    service: "AWS Fargate"
  },
  {
    id: 14,
    domain: "Security and Compliance",
    type: "single",
    question: "A company wants a managed threat detection service that continuously analyzes AWS CloudTrail events, VPC Flow Logs, and DNS query logs to find signs of compromised instances or misused credentials. Which service meets this requirement?",
    options: [
      "Amazon Inspector",
      "Amazon Macie",
      "Amazon GuardDuty",
      "AWS Config"
    ],
    answer: [2],
    explanation: "Amazon GuardDuty is an intelligent threat detection service. It uses machine learning, anomaly detection, and threat intelligence to analyze sources such as CloudTrail management events, VPC Flow Logs, and DNS logs. It produces findings such as cryptocurrency mining, communication with known malicious IP addresses, or unusual API calls. You do not deploy any agents for these core data sources.\n\nWhy the others are wrong:\n• Amazon Inspector scans workloads for software vulnerabilities and unintended network exposure. It does not analyze activity logs for threats.\n• Amazon Macie discovers sensitive data, such as PII, in Amazon S3.\n• AWS Config records resource configurations and evaluates them against rules. It is not a threat detection service.",
    service: "Amazon GuardDuty"
  },
  {
    id: 15,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A company has steady compute usage across Amazon EC2, AWS Lambda, and AWS Fargate. It wants a discount in exchange for a 1-year commitment, but it also wants to stay free to change instance families, sizes, operating systems, and Regions. Which pricing model BEST meets these requirements?",
    options: [
      "EC2 Instance Savings Plans",
      "Compute Savings Plans",
      "Standard Reserved Instances",
      "Spot Instances"
    ],
    answer: [1],
    explanation: "Compute Savings Plans give you a discount in exchange for committing to a consistent amount of compute usage (measured in $/hour) for 1 or 3 years. The discount applies automatically to EC2 usage of any instance family, size, operating system, tenancy, or Region, and also to Fargate and Lambda usage.\n\nWhy the others are wrong:\n• EC2 Instance Savings Plans give a larger discount, but they lock you into one instance family in one Region and do not cover Lambda or Fargate.\n• Standard Reserved Instances are tied to specific instance attributes, such as the instance family and Region, and do not cover Lambda or Fargate.\n• Spot Instances need no commitment, but they can be interrupted and do not apply to Lambda.",
    service: "Savings Plans"
  },
  {
    id: 16,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company must close its data center within 3 months. It plans to move its applications to Amazon EC2 as they are, without changing any code, and to optimize them after the migration. Which migration strategy is the company using?",
    options: [
      "Replatform",
      "Refactor",
      "Repurchase",
      "Rehost"
    ],
    answer: [3],
    explanation: "Rehosting, also called 'lift and shift', moves applications to the cloud without changes. It is often the fastest way to migrate on a tight deadline, and you can optimize the applications once they run on AWS. Tools such as AWS Application Migration Service automate rehosting.\n\nWhy the others are wrong:\n• Replatforming ('lift, tinker, and shift') makes a few cloud optimizations during the move, such as switching to a managed database.\n• Refactoring (re-architecting) changes the application significantly, often to use cloud-native features. It takes the most time and effort.\n• Repurchasing ('drop and shop') replaces the application with a different product, usually a SaaS product.",
    service: "Migration strategies (the 7 Rs)"
  },
  {
    id: 17,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company must keep compliance archives for 10 years. The data is retrieved at most once or twice a year, and a retrieval time of up to 12 hours is acceptable. Which Amazon S3 storage class is the MOST cost-effective?",
    options: [
      "S3 Standard-Infrequent Access",
      "S3 Glacier Flexible Retrieval",
      "S3 Glacier Deep Archive",
      "S3 Intelligent-Tiering"
    ],
    answer: [2],
    explanation: "S3 Glacier Deep Archive is the lowest-cost S3 storage class. It is designed for long-term retention of data that is accessed once or twice a year, and standard retrievals finish within 12 hours, which meets the requirement.\n\nWhy the others are wrong:\n• S3 Standard-IA is for data that is accessed less often but must be available within milliseconds. It costs much more per GB than the archive classes.\n• S3 Glacier Flexible Retrieval offers faster retrieval (minutes to hours) but costs more per GB than Deep Archive. That speed is not needed here.\n• S3 Intelligent-Tiering is for unknown or changing access patterns. Here the access pattern is known, so choosing Deep Archive directly is cheaper.",
    service: "Amazon S3 storage classes"
  },
  {
    id: 18,
    domain: "Security and Compliance",
    type: "single",
    question: "A company's public web application is receiving many SQL injection and cross-site scripting (XSS) attempts. Which AWS service can inspect incoming HTTP(S) requests and block these attacks?",
    options: [
      "AWS Shield Standard",
      "AWS WAF",
      "Network ACLs",
      "Amazon Inspector"
    ],
    answer: [1],
    explanation: "AWS WAF is a web application firewall. It filters HTTP(S) requests at Layer 7 using rules, including managed rule groups for common threats such as SQL injection and XSS. It can protect Amazon CloudFront distributions, Application Load Balancers, Amazon API Gateway APIs, and other resources.\n\nWhy the others are wrong:\n• AWS Shield Standard protects against common network- and transport-layer (Layer 3 and 4) DDoS attacks. It does not inspect application requests for injection attacks.\n• Network ACLs are stateless subnet firewalls that filter by IP address, protocol, and port. They cannot read the content of HTTP requests.\n• Amazon Inspector finds software vulnerabilities in workloads. It does not block live traffic.",
    service: "AWS WAF"
  },
  {
    id: 19,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company needs a shared file system that hundreds of Linux-based Amazon EC2 instances in several Availability Zones can mount at the same time. Storage must grow and shrink automatically as files are added and removed. Which service meets these requirements?",
    options: [
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon EC2 instance store",
      "Amazon S3 Glacier Flexible Retrieval"
    ],
    answer: [1],
    explanation: "Amazon EFS is a fully managed, elastic NFS file system for Linux workloads. Thousands of EC2 instances, containers, and Lambda functions in multiple AZs can access it at the same time, and it grows and shrinks automatically, so you pay only for the storage you use.\n\nWhy the others are wrong:\n• An EBS volume is block storage in a single AZ, normally attached to one instance. (Multi-Attach is limited to certain volume types and to instances in the same AZ.)\n• Instance store is temporary block storage physically attached to the host. Its data is lost when the instance stops, and other instances cannot share it.\n• S3 Glacier Flexible Retrieval is archive object storage, not a file system that can be mounted.",
    service: "Amazon EFS"
  },
  {
    id: 20,
    domain: "Security and Compliance",
    type: "multiple",
    question: "A company stores sensitive documents in Amazon S3. Under the AWS shared responsibility model, which of the following are the company's responsibilities?",
    options: [
      "Replacing failed disk drives in the S3 storage fleet",
      "Managing access to buckets and objects by using IAM policies and bucket policies",
      "Patching the operating systems of the servers that run Amazon S3",
      "Ensuring the physical security of the data centers that store the objects",
      "Classifying the data and deciding who should be allowed to access it"
    ],
    answer: [1, 4],
    explanation: "With a managed service such as Amazon S3, AWS operates the infrastructure, the operating systems, and the platform. The customer is still responsible for its data: classifying it, controlling who can access it (IAM policies, bucket policies, S3 Block Public Access), and choosing encryption settings and keys.\n\nWhy the others are wrong:\n• Replacing hardware, patching the servers that run S3, and physical data center security are all part of security OF the cloud, which AWS manages.",
    service: "AWS shared responsibility model"
  },
  {
    id: 21,
    domain: "Cloud Concepts",
    type: "multiple",
    question: "Which perspectives of the AWS Cloud Adoption Framework (AWS CAF) focus on technical capabilities?",
    options: [
      "Platform",
      "Business",
      "Operations",
      "People",
      "Governance"
    ],
    answer: [0, 2],
    explanation: "The AWS CAF groups capabilities into six perspectives. Business, People, and Governance focus on business capabilities. Platform, Security, and Operations focus on technical capabilities. The Platform perspective helps you build an enterprise-grade, scalable hybrid cloud platform. The Operations perspective makes sure cloud services are delivered at a level that meets business needs (observability, incident management, and so on).\n\nWhy the others are wrong:\n• Business makes sure cloud investments speed up digital transformation and business outcomes.\n• People covers culture, organizational structure, leadership, and workforce skills.\n• Governance orchestrates cloud initiatives to maximize benefits and reduce risk (program management, risk management, cloud financial management).",
    service: "AWS Cloud Adoption Framework (AWS CAF)"
  },
  {
    id: 22,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A mobile gaming company needs a fully managed NoSQL database that stores player profiles as key-value items and delivers consistent single-digit-millisecond performance at any scale. Which AWS service should it use?",
    options: [
      "Amazon DynamoDB",
      "Amazon RDS for PostgreSQL",
      "Amazon Redshift",
      "Amazon Neptune"
    ],
    answer: [0],
    explanation: "Amazon DynamoDB is a fully managed, serverless NoSQL key-value and document database. It delivers single-digit-millisecond performance at virtually any scale, with built-in high availability, automatic scaling, and global tables for multi-Region replication.\n\nWhy the others are wrong:\n• Amazon RDS for PostgreSQL is a relational (SQL) database, not a NoSQL key-value store, and it does not scale horizontally in the same way.\n• Amazon Redshift is a data warehouse for analytics (OLAP), not for low-latency application lookups.\n• Amazon Neptune is a graph database for highly connected data, such as social networks or fraud detection.",
    service: "Amazon DynamoDB"
  },
  {
    id: 23,
    domain: "Security and Compliance",
    type: "single",
    question: "An online retailer wants protection against large and sophisticated DDoS attacks on its applications. It also wants 24/7 access to the AWS Shield Response Team (SRT) and protection against extra scaling charges caused by an attack. Which service should the retailer use?",
    options: [
      "AWS Shield Standard",
      "AWS WAF",
      "AWS Shield Advanced",
      "Amazon GuardDuty"
    ],
    answer: [2],
    explanation: "AWS Shield Advanced is a paid service that adds enhanced DDoS detection and mitigation for resources such as Amazon CloudFront, Amazon Route 53, Elastic Load Balancing, Elastic IP addresses, and AWS Global Accelerator. It includes 24/7 access to the Shield Response Team (for customers with Business or Enterprise level support) and DDoS cost protection against scaling charges caused by an attack.\n\nWhy the others are wrong:\n• AWS Shield Standard is automatic and free, and it protects against the most common Layer 3 and 4 attacks. It does not include the SRT or cost protection.\n• AWS WAF filters web requests, but on its own it does not provide DDoS response support or cost protection.\n• Amazon GuardDuty detects threats in account activity. It does not mitigate DDoS attacks.",
    service: "AWS Shield Advanced"
  },
  {
    id: 24,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A finance team wants to receive an email alert when the company's forecasted AWS spend for the month is expected to go over $5,000. Which AWS service should the team use?",
    options: [
      "AWS Budgets",
      "AWS Cost Explorer",
      "AWS Pricing Calculator",
      "AWS Cost and Usage Report"
    ],
    answer: [0],
    explanation: "AWS Budgets lets you set custom cost, usage, Reserved Instance, or Savings Plans budgets. It sends alerts (by email or through Amazon SNS) when actual or forecasted values go over a threshold. Budget actions can also respond automatically, for example by applying an IAM policy.\n\nWhy the others are wrong:\n• AWS Cost Explorer visualizes and analyzes historical costs and shows forecasts, but threshold alerts are set up in AWS Budgets.\n• AWS Pricing Calculator estimates the cost of architectures you have not built yet.\n• The Cost and Usage Report (now delivered through AWS Data Exports) is the most detailed billing dataset, delivered to S3 for analysis. It does not send alerts.",
    service: "AWS Budgets"
  },
  {
    id: 25,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company's leadership wants to reduce the environmental impact of its cloud workloads. It plans to measure that impact, maximize resource utilization, and use managed services and more efficient hardware to reduce the energy needed for each unit of work. Which pillar of the AWS Well-Architected Framework provides guidance for this goal?",
    options: [
      "Sustainability",
      "Cost optimization",
      "Performance efficiency",
      "Operational excellence"
    ],
    answer: [0],
    explanation: "The sustainability pillar focuses on reducing the environmental impact of running cloud workloads. Its design principles include understanding your impact, setting sustainability goals, maximizing utilization, adopting new and more efficient hardware and software, using managed services, and reducing the downstream impact of your workloads.\n\nWhy the others are wrong:\n• Cost optimization often leads to similar actions, such as removing idle resources, but its goal is to deliver business value at the lowest price, not to reduce environmental impact.\n• Performance efficiency is about using resources efficiently to meet performance requirements as demand changes.\n• Operational excellence is about running workloads well and continuously improving operations.",
    service: "AWS Well-Architected Framework"
  },
  {
    id: 26,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company runs a production relational database on Amazon RDS. If the primary database instance fails, the database must fail over automatically to a synchronously replicated standby in another Availability Zone. What should the company configure?",
    options: [
      "A read replica in the same Availability Zone",
      "An RDS Multi-AZ deployment",
      "Daily automated backups",
      "An Amazon ElastiCache cluster"
    ],
    answer: [1],
    explanation: "An RDS Multi-AZ deployment keeps a synchronously replicated standby in a different AZ. If the primary fails, or during some types of maintenance, RDS fails over to the standby automatically and the database endpoint stays the same. This provides high availability.\n\nWhy the others are wrong:\n• Read replicas use asynchronous replication and are mainly for scaling read traffic. Promoting a replica is a manual action, and a replica in the same AZ does not protect against an AZ failure.\n• Automated backups allow point-in-time recovery, but restoring from a backup is not an automatic failover and takes longer.\n• Amazon ElastiCache is an in-memory cache. It can speed up reads, but it does not provide database failover.",
    service: "Amazon RDS Multi-AZ"
  },
  {
    id: 27,
    domain: "Security and Compliance",
    type: "single",
    question: "A company wants a managed service to create and control the encryption keys that protect data in Amazon S3, Amazon EBS, and other AWS services. Every use of a key must be logged in AWS CloudTrail. Which service should the company use?",
    options: [
      "AWS Secrets Manager",
      "AWS CloudHSM",
      "AWS Certificate Manager (ACM)",
      "AWS Key Management Service (AWS KMS)"
    ],
    answer: [3],
    explanation: "AWS KMS is a managed service for creating and controlling cryptographic keys. It is integrated with most AWS services for encryption at rest, lets you control who can use each key through key policies, and records every API call that uses a key in AWS CloudTrail for auditing.\n\nWhy the others are wrong:\n• AWS Secrets Manager stores and automatically rotates secrets such as database passwords and API keys. It uses KMS to encrypt them, but it does not manage the encryption keys of other services.\n• AWS CloudHSM gives you dedicated, single-tenant hardware security modules that you manage yourself. It is for strict requirements that call for exclusive control of the HSMs, not the standard integrated option.\n• ACM provisions and manages SSL/TLS certificates, which are used for encryption in transit.",
    service: "AWS KMS"
  },
  {
    id: 28,
    domain: "Cloud Technology and Services",
    type: "multiple",
    question: "A company wants to define its AWS infrastructure as code so that it can deploy identical environments repeatedly across multiple accounts. Which AWS services or tools can the company use?",
    options: [
      "Amazon CloudWatch",
      "AWS Trusted Advisor",
      "AWS CloudFormation",
      "AWS Artifact",
      "AWS Cloud Development Kit (AWS CDK)"
    ],
    answer: [2, 4],
    explanation: "AWS CloudFormation provisions resources from declarative JSON or YAML templates (stacks), and StackSets can deploy the same stack across multiple accounts and Regions. The AWS CDK lets you define infrastructure in familiar programming languages such as TypeScript or Python. It generates CloudFormation templates and deploys them.\n\nWhy the others are wrong:\n• Amazon CloudWatch monitors resources and applications (metrics, logs, alarms). It does not provision infrastructure.\n• AWS Trusted Advisor makes best-practice recommendations about cost, security, performance, and more.\n• AWS Artifact provides AWS compliance reports and agreements.",
    service: "AWS CloudFormation / AWS CDK"
  },
  {
    id: 29,
    domain: "Security and Compliance",
    type: "single",
    question: "A security team wants one place to aggregate, organize, and prioritize security findings from Amazon GuardDuty, Amazon Inspector, and Amazon Macie across all of its accounts. It also wants automated checks against best-practice standards such as the CIS AWS Foundations Benchmark. Which service meets these requirements?",
    options: [
      "AWS Security Hub",
      "Amazon Detective",
      "AWS Trusted Advisor",
      "AWS CloudTrail"
    ],
    answer: [0],
    explanation: "AWS Security Hub gives you a comprehensive view of your security posture. It collects and prioritizes findings from AWS security services (GuardDuty, Inspector, Macie, and others) and from partner tools across accounts and Regions. It also runs automated best-practice checks against standards such as CIS and AWS Foundational Security Best Practices (newer AWS documentation calls this posture-check capability AWS Security Hub CSPM).\n\nWhy the others are wrong:\n• Amazon Detective helps you investigate the root cause of a finding by analyzing and visualizing related log data. It does not aggregate findings or run compliance checks.\n• AWS Trusted Advisor gives general best-practice recommendations across several categories. It is not a central dashboard of security findings.\n• AWS CloudTrail records API activity. It is a data source, not a findings aggregator.",
    service: "AWS Security Hub"
  },
  {
    id: 30,
    domain: "Cloud Concepts",
    type: "single",
    question: "Which of the following is a design principle of the operational excellence pillar of the AWS Well-Architected Framework?",
    options: [
      "Implement a strong identity foundation",
      "Adopt a consumption model",
      "Make frequent, small, reversible changes",
      "Democratize advanced technologies"
    ],
    answer: [2],
    explanation: "Operational excellence covers running and monitoring systems and continuously improving processes. Its design principles include making frequent, small, reversible changes, safely automating where possible, anticipating failure, refining operations procedures frequently, and learning from all operational events.\n\nWhy the others are wrong:\n• 'Implement a strong identity foundation' is a design principle of the security pillar.\n• 'Adopt a consumption model' (pay only for what you use) is a design principle of the cost optimization pillar.\n• 'Democratize advanced technologies' (consume complex technologies as managed services) is a design principle of the performance efficiency pillar.",
    service: "AWS Well-Architected Framework"
  },
  {
    id: 31,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company wants to run complex SQL analytics queries across petabytes of structured historical sales data to power its business intelligence dashboards. Which AWS service is designed for this data warehousing workload?",
    options: [
      "Amazon ElastiCache",
      "Amazon DynamoDB",
      "Amazon Neptune",
      "Amazon Redshift"
    ],
    answer: [3],
    explanation: "Amazon Redshift is a fully managed, petabyte-scale cloud data warehouse. It uses columnar storage and massively parallel processing to run complex analytical (OLAP) SQL queries quickly, and it integrates with BI tools. Redshift Serverless removes the need to manage clusters.\n\nWhy the others are wrong:\n• Amazon ElastiCache is an in-memory cache (Valkey, Redis OSS, or Memcached) for sub-millisecond reads. It is not a data warehouse.\n• Amazon DynamoDB is a NoSQL database for high-scale transactional workloads, not for complex analytical SQL.\n• Amazon Neptune is a graph database for relationship queries.",
    service: "Amazon Redshift"
  },
  {
    id: 32,
    domain: "Security and Compliance",
    type: "single",
    question: "A company wants to automatically and continuously scan its Amazon EC2 instances, container images in Amazon ECR, and AWS Lambda functions for software vulnerabilities and unintended network exposure. Which service should the company use?",
    options: [
      "Amazon Inspector",
      "AWS Shield Advanced",
      "Amazon Detective",
      "AWS Trusted Advisor"
    ],
    answer: [0],
    explanation: "Amazon Inspector is an automated vulnerability management service. It continuously scans EC2 instances, container images in Amazon ECR, and Lambda functions for known software vulnerabilities (CVEs) and unintended network exposure, and it gives each finding a risk score to help you prioritize.\n\nWhy the others are wrong:\n• AWS Shield Advanced protects against DDoS attacks. It does not scan software.\n• Amazon Detective investigates security findings by analyzing log data.\n• Trusted Advisor checks account configuration against best practices (for example, security groups with open ports), but it does not scan operating systems or code for CVEs.",
    service: "Amazon Inspector"
  },
  {
    id: 33,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "Before migrating, a company wants to estimate the monthly cost of a proposed AWS architecture that includes Amazon EC2, Amazon RDS, and Amazon S3. Nothing has been deployed yet. Which tool should the company use?",
    options: [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Pricing Calculator",
      "AWS Billing Conductor"
    ],
    answer: [2],
    explanation: "AWS Pricing Calculator is a free web-based tool for modeling solutions before you build them. You configure each service, see the estimated monthly and annual cost, and can export or share the estimate.\n\nWhy the others are wrong:\n• AWS Cost Explorer analyzes costs and usage you have already incurred, and forecasts from that history.\n• AWS Budgets tracks actual or forecasted spending against thresholds you set.\n• AWS Billing Conductor creates custom billing views and pricing (for example, for showback or chargeback). It does not estimate new architectures.",
    service: "AWS Pricing Calculator"
  },
  {
    id: 34,
    domain: "Cloud Concepts",
    type: "single",
    question: "During a migration, a company moves its self-managed MySQL database from an on-premises server to Amazon RDS for MySQL. The application code barely changes, but the company no longer has to manage backups and patching. Which migration strategy does this describe?",
    options: [
      "Rehost",
      "Replatform",
      "Relocate",
      "Retain"
    ],
    answer: [1],
    explanation: "Replatforming ('lift, tinker, and shift') makes a few cloud optimizations to gain a real benefit, such as moving to a managed database service, without changing the core architecture of the application.\n\nWhy the others are wrong:\n• Rehosting moves the workload as it is, for example by installing MySQL on an EC2 instance, so the company would still manage backups and patching.\n• Relocating moves infrastructure at the hypervisor level without changing it, for example moving VMware-based workloads to VMware Cloud on AWS.\n• Retaining means deciding to keep the application on premises for now.",
    service: "Migration strategies (the 7 Rs)"
  },
  {
    id: 35,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company stores application log files in Amazon S3. Analysts want to run ad hoc SQL queries directly against the files, without loading the data into a database or managing any infrastructure, and pay only for the queries they run. Which service should they use?",
    options: [
      "Amazon Athena",
      "Amazon EMR",
      "Amazon Kinesis Data Streams",
      "Amazon Aurora"
    ],
    answer: [0],
    explanation: "Amazon Athena is a serverless, interactive query service that analyzes data in Amazon S3 with standard SQL. There is no infrastructure to set up, and you pay for the amount of data each query scans. Compressed and columnar formats such as Parquet lower the cost.\n\nWhy the others are wrong:\n• Amazon EMR runs big data frameworks such as Apache Spark and Hive. It is powerful, but it needs more setup (clusters or EMR Serverless applications) than simple ad hoc SQL.\n• Amazon Kinesis Data Streams collects and processes real-time streaming data. It does not query files stored in S3.\n• Amazon Aurora is a relational database, so the data would first have to be loaded into it.",
    service: "Amazon Athena"
  },
  {
    id: 36,
    domain: "Security and Compliance",
    type: "single",
    question: "An external auditor asks a company for copies of AWS's SOC 2 report and ISO 27001 certification. Where can the company download these documents on demand?",
    options: [
      "AWS Audit Manager",
      "AWS Config",
      "AWS Artifact",
      "AWS Trusted Advisor"
    ],
    answer: [2],
    explanation: "AWS Artifact is a self-service portal for on-demand access to AWS security and compliance reports (such as SOC, PCI, and ISO reports). You can also use it to review and accept agreements such as the Business Associate Addendum (BAA).\n\nWhy the others are wrong:\n• AWS Audit Manager continuously collects evidence about YOUR use of AWS to help you prepare for your own audits. It does not provide AWS's reports.\n• AWS Config records and evaluates the configuration of your resources.\n• AWS Trusted Advisor gives best-practice recommendations. It does not provide compliance documents.",
    service: "AWS Artifact"
  },
  {
    id: 37,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "Which statement about security groups in an Amazon VPC is correct?",
    options: [
      "Security groups are stateless, so return traffic must be explicitly allowed",
      "Security groups are applied at the subnet level and evaluate rules in numbered order",
      "Security groups are stateful virtual firewalls for instances and support allow rules only",
      "Security groups support both allow rules and deny rules"
    ],
    answer: [2],
    explanation: "A security group acts as a virtual firewall for resources such as EC2 instances (at the network interface level). It is stateful: if an inbound request is allowed, the response is automatically allowed out. Security groups support only allow rules, and all rules are evaluated together before traffic is allowed. One security group can be attached to many instances.\n\nWhy the others are wrong:\n• Being stateless, working at the subnet level, evaluating rules in numbered order, and supporting explicit deny rules are all characteristics of network ACLs (NACLs), not security groups.",
    service: "Amazon VPC security groups"
  },
  {
    id: 38,
    domain: "Security and Compliance",
    type: "single",
    question: "A company stores millions of files in Amazon S3. It must automatically discover and report any objects that contain sensitive data such as credit card numbers or other personally identifiable information (PII). Which service should the company use?",
    options: [
      "Amazon GuardDuty",
      "AWS Security Hub",
      "Amazon Cognito",
      "Amazon Macie"
    ],
    answer: [3],
    explanation: "Amazon Macie is a data security service that uses machine learning and pattern matching to discover, classify, and help protect sensitive data in Amazon S3. It reports findings such as PII or financial data, and it also flags bucket-level risks such as buckets that are public or unencrypted.\n\nWhy the others are wrong:\n• Amazon GuardDuty detects threats from account and network activity. It does not classify the contents of objects.\n• AWS Security Hub can aggregate Macie's findings, but it does not discover sensitive data itself.\n• Amazon Cognito provides sign-up, sign-in, and user management for web and mobile apps.",
    service: "Amazon Macie"
  },
  {
    id: 39,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company's cloud adoption has stalled. Employees lack cloud skills, and teams resist new ways of working. Which AWS Cloud Adoption Framework (AWS CAF) perspective focuses on culture, organizational change management, and workforce transformation?",
    options: [
      "Governance",
      "Platform",
      "Business",
      "People"
    ],
    answer: [3],
    explanation: "The People perspective acts as a bridge between technology and business. It covers culture, organizational design, leadership, change acceleration, and workforce transformation, so that people have the skills and mindset to adopt the cloud successfully.\n\nWhy the others are wrong:\n• Governance orchestrates cloud initiatives while maximizing benefits and minimizing risk (program and project management, risk management, cloud financial management).\n• Platform is a technical perspective about building a scalable hybrid cloud platform.\n• Business makes sure cloud investments speed up digital transformation and business outcomes.",
    service: "AWS Cloud Adoption Framework (AWS CAF)"
  },
  {
    id: 40,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company needs a dedicated, private network connection from its on-premises data center to AWS that does not travel over the public internet and gives more consistent network performance. Which service should it use?",
    options: [
      "AWS Site-to-Site VPN",
      "AWS Direct Connect",
      "Amazon CloudFront",
      "VPC peering"
    ],
    answer: [1],
    explanation: "AWS Direct Connect provides a dedicated private connection between your premises (or a colocation facility) and AWS. Because the traffic does not travel over the public internet, you get more consistent latency and throughput, and it can lower data transfer out costs for large volumes.\n\nWhy the others are wrong:\n• AWS Site-to-Site VPN creates encrypted tunnels over the public internet. It is quick to set up, but its performance depends on internet conditions.\n• Amazon CloudFront is a content delivery network for end users.\n• VPC peering connects two VPCs to each other. It does not connect an on-premises data center.",
    service: "AWS Direct Connect"
  },
  {
    id: 41,
    domain: "Security and Compliance",
    type: "single",
    question: "A company uses AWS Organizations to manage many AWS accounts. It must make sure that no one in any member account, including account administrators, can launch resources in AWS Regions outside Europe. What is the MOST effective way to enforce this centrally?",
    options: [
      "Attach IAM permissions boundaries to every IAM user in each account",
      "Apply a service control policy (SCP) to the organizational units that contain the accounts",
      "Create AWS Config rules that detect resources in other Regions",
      "Configure security groups to block traffic from other Regions"
    ],
    answer: [1],
    explanation: "Service control policies are AWS Organizations policies that set the maximum permissions available in member accounts. An SCP that denies actions outside the approved Regions applies to every user and role in the affected accounts, including the member account's root user and its administrators. SCPs do not grant permissions. They only limit them.\n\nWhy the others are wrong:\n• Permissions boundaries would have to be set on every principal, one by one, in every account, and account administrators could change or remove them.\n• AWS Config rules detect and report noncompliant resources after they are created. They do not prevent the action.\n• Security groups control network traffic to resources. They cannot restrict which Regions are used.",
    service: "AWS Organizations (SCPs)"
  },
  {
    id: 42,
    domain: "Billing, Pricing, and Support",
    type: "multiple",
    question: "A company uses AWS Organizations to manage 20 AWS accounts. What are benefits of consolidated billing?",
    options: [
      "Each account receives Enterprise Support at no extra cost",
      "The company receives a single bill for all accounts in the organization",
      "Data transfer between all AWS Regions becomes free",
      "Usage is combined across accounts, so the organization can reach volume pricing tiers sooner",
      "Service quotas no longer apply to member accounts"
    ],
    answer: [1, 3],
    explanation: "Consolidated billing is a free feature of AWS Organizations. It gives you one bill for multiple accounts, combines usage across all accounts so you reach volume discount tiers (for example, for Amazon S3) sooner, and lets Reserved Instance and Savings Plans discounts be shared across accounts.\n\nWhy the others are wrong:\n• Support plans are purchased and billed separately. Consolidated billing does not include Enterprise Support.\n• Data transfer between Regions is still charged.\n• Service quotas still apply to each account.",
    service: "AWS Organizations (consolidated billing)"
  },
  {
    id: 43,
    domain: "Cloud Concepts",
    type: "multiple",
    question: "A company is comparing its on-premises data center with the AWS Cloud. Which of the following are advantages of the AWS Cloud?",
    options: [
      "The company owns and depreciates the physical hardware",
      "The ability to deploy applications in multiple geographic Regions in minutes",
      "Capacity must be purchased in advance for peak demand",
      "AWS becomes responsible for securing the company's data and application code",
      "Lower pay-as-you-go prices because AWS combines usage from hundreds of thousands of customers"
    ],
    answer: [1, 4],
    explanation: "Two of the six advantages of cloud computing are going global in minutes (deploying to AWS Regions around the world with a few clicks) and benefiting from massive economies of scale (AWS's huge combined usage lowers its costs, and it passes the savings on to customers as lower prices).\n\nWhy the others are wrong:\n• Owning and depreciating hardware is part of on-premises capital spending, not a cloud benefit.\n• Buying capacity in advance for peak demand is the 'guessing capacity' problem that the cloud removes.\n• Under the shared responsibility model, customers stay responsible for their data and application code. AWS secures the underlying infrastructure.",
    service: "Six advantages of cloud computing"
  },
  {
    id: 44,
    domain: "Cloud Technology and Services",
    type: "multiple",
    question: "A company wants to analyze recordings of customer support calls. It needs to convert the speech to text and then determine whether each conversation was positive or negative. Which AWS services should the company use?",
    options: [
      "Amazon Transcribe",
      "Amazon Polly",
      "Amazon Comprehend",
      "Amazon Rekognition",
      "Amazon Translate"
    ],
    answer: [0, 2],
    explanation: "Amazon Transcribe uses automatic speech recognition to convert speech to text. Amazon Comprehend is a natural language processing (NLP) service that detects sentiment, key phrases, entities, and language in text. Together they turn call audio into sentiment insights.\n\nWhy the others are wrong:\n• Amazon Polly does the opposite of Transcribe: it turns text into lifelike speech.\n• Amazon Rekognition analyzes images and video, for example to detect objects or faces.\n• Amazon Translate translates text between languages. It does not detect sentiment.",
    service: "Amazon Transcribe / Amazon Comprehend"
  },
  {
    id: 45,
    domain: "Security and Compliance",
    type: "multiple",
    question: "A company is reviewing how it uses AWS Identity and Access Management (IAM). Which of the following are IAM security best practices?",
    options: [
      "Use the root user for everyday administrative tasks",
      "Share a single IAM user among team members to simplify management",
      "Require multi-factor authentication (MFA) for human users",
      "Grant only the permissions needed to perform a task (least privilege)",
      "Create long-term access keys for every IAM user by default"
    ],
    answer: [2, 3],
    explanation: "AWS recommends requiring MFA, applying least-privilege permissions, using temporary credentials (federation through IAM Identity Center, or IAM roles) instead of long-term access keys, and regularly removing unused users, roles, and permissions.\n\nWhy the others are wrong:\n• The root user should be locked away and used only for the few tasks that require it.\n• Shared credentials remove individual accountability, because CloudTrail cannot show which person made a change.\n• Long-term access keys should be avoided where possible. Create them only when needed, and rotate them regularly.",
    service: "AWS IAM"
  },
  {
    id: 46,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company decides to stop running its self-hosted customer relationship management (CRM) system and to move its users to a software as a service (SaaS) CRM product instead. Which migration strategy is this?",
    options: [
      "Refactor",
      "Retire",
      "Rehost",
      "Repurchase"
    ],
    answer: [3],
    explanation: "Repurchasing ('drop and shop') means moving to a different product, usually a SaaS product, in place of an existing application, such as replacing a self-hosted CRM with a SaaS CRM. AWS Marketplace can be used to find and buy such products.\n\nWhy the others are wrong:\n• Refactoring re-architects the existing application to use cloud-native features. The company would keep its own application.\n• Retiring means shutting down applications that are no longer needed, without replacing them.\n• Rehosting moves the existing CRM to AWS unchanged, so the company would still run it.",
    service: "Migration strategies (the 7 Rs)"
  },
  {
    id: 47,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company wants to register a domain name for its website and automatically send users to a standby site in another Region if health checks show that the primary site is unavailable. Which AWS service provides these capabilities?",
    options: [
      "Elastic Load Balancing",
      "AWS Global Accelerator",
      "Amazon API Gateway",
      "Amazon Route 53"
    ],
    answer: [3],
    explanation: "Amazon Route 53 is a highly available DNS service that also offers domain registration and health checks. With a failover routing policy, Route 53 answers DNS queries with the primary endpoint while it is healthy and with the secondary endpoint when health checks fail.\n\nWhy the others are wrong:\n• Elastic Load Balancing spreads traffic across targets, usually within one Region. It does not register domains.\n• AWS Global Accelerator can route traffic to healthy Regional endpoints through static IP addresses, but it does not register domain names or provide DNS.\n• Amazon API Gateway creates and manages APIs. It does not register domains or perform DNS failover.",
    service: "Amazon Route 53"
  },
  {
    id: 48,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A startup on the AWS Basic Support plan has a technical question about configuring Amazon S3 lifecycle rules. Which resource can it use at no additional cost?",
    options: [
      "A designated Technical Account Manager (TAM)",
      "AWS re:Post, the AWS community Q&A site, and AWS documentation",
      "AWS Infrastructure Event Management",
      "24/7 phone access to Cloud Support Engineers for technical issues"
    ],
    answer: [1],
    explanation: "Every AWS customer, including those on Basic Support, gets 24/7 customer service for account and billing questions, AWS documentation, whitepapers, AWS re:Post, the AWS Health Dashboard, and the core AWS Trusted Advisor checks.\n\nWhy the others are wrong:\n• A designated Technical Account Manager comes only with the highest support tier (Enterprise).\n• Infrastructure Event Management (planning help for launches and major events) is included only in higher support tiers or offered for an extra fee.\n• Technical support from Cloud Support Engineers by phone, chat, and email starts with the paid plans. Basic Support does not include technical support cases.",
    service: "AWS Support plans"
  },
  {
    id: 49,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company is preparing a total cost of ownership (TCO) comparison between its on-premises data center and AWS. Which on-premises cost is MOST often overlooked and should be included in the comparison?",
    options: [
      "Facilities costs such as power, cooling, and physical space, and the staff who maintain the hardware",
      "Charges for inbound data transfer into AWS",
      "Per-second billing for Amazon EC2 instances",
      "Fees for the core AWS Trusted Advisor checks"
    ],
    answer: [0],
    explanation: "A fair TCO comparison includes more than server prices. On premises, there are also facility costs (power, cooling, space, physical security), network equipment, hardware refresh cycles, software licenses, and the labor needed to rack, patch, and maintain everything. These indirect costs are often left out, which makes on premises look cheaper than it really is.\n\nWhy the others are wrong:\n• Data transfer INTO AWS is generally free, and it is not an on-premises cost anyway.\n• Per-second billing is an AWS pricing feature that reduces cost. It is not an on-premises cost.\n• The core Trusted Advisor checks are free for all customers.",
    service: "Cloud economics (TCO)"
  },
  {
    id: 50,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company discovers that a production Amazon EC2 instance was terminated yesterday. The security team needs to find out which IAM identity made the API call and when. Which AWS service provides this information?",
    options: [
      "Amazon CloudWatch metrics",
      "AWS Config",
      "AWS CloudTrail",
      "VPC Flow Logs"
    ],
    answer: [2],
    explanation: "AWS CloudTrail records API calls made in your account from the console, the CLI, and the SDKs, including who made each call, when, from which IP address, and with which parameters. CloudTrail Event history shows the last 90 days of management events at no charge, so the team can search it for the TerminateInstances event.\n\nWhy the others are wrong:\n• CloudWatch metrics track performance data such as CPU utilization. They do not record who called an API.\n• AWS Config records how resource configurations change over time. To show who made a change, it relies on the related CloudTrail events.\n• VPC Flow Logs capture IP traffic information for network interfaces, not API activity.",
    service: "AWS CloudTrail"
  },

  // ===================== Batch 2 (questions 51-100) =====================
  {
    id: 51,
    domain: "Cloud Concepts",
    type: "single",
    question: "An online ticketing website gets a sudden surge of traffic whenever a popular concert goes on sale, and very little traffic the rest of the time. The company wants its infrastructure to add capacity automatically during a surge and remove it when the surge ends. Which cloud concept does this describe?",
    options: [
      "Durability",
      "Fault isolation",
      "Elasticity",
      "Data residency"
    ],
    answer: [2],
    explanation: "Elasticity is the ability to acquire resources as you need them and release them when you no longer need them, so capacity tracks demand automatically. On AWS this is typically done with services such as Amazon EC2 Auto Scaling.\n\nWhy the others are wrong:\n• Durability describes how well stored data is protected against loss (for example, Amazon S3 is designed for 99.999999999% durability). It says nothing about matching capacity to demand.\n• Fault isolation means containing a failure so it does not spread, for example by using separate Availability Zones.\n• Data residency is about keeping data in a particular geographic location to meet legal or regulatory requirements.",
    service: "Elasticity (Amazon EC2 Auto Scaling)"
  },
  {
    id: 52,
    domain: "Security and Compliance",
    type: "multiple",
    question: "A company is setting up AWS accounts for its developers. Which of the following are AWS Identity and Access Management (IAM) best practices?",
    options: [
      "Require multi-factor authentication (MFA) for users who sign in to the AWS Management Console",
      "Create one set of access keys and share it among all developers on the team",
      "Use the root user for everyday administrative tasks",
      "Grant only the permissions that each user or workload needs to do its job",
      "Store long-term access keys in the source code of applications that run on EC2 instances"
    ],
    answer: [0, 3],
    explanation: "Requiring MFA adds a second factor, so a stolen password alone is not enough to sign in. Granting least privilege (only the permissions a person or workload needs) limits the damage if credentials are ever misused.\n\nWhy the others are wrong:\n• Shared access keys make it impossible to tell who did what, and every person would have to be re-keyed if one left. Each identity should have its own credentials.\n• The root user has unrestricted access to the account. It should be protected with MFA and used only for the few tasks that require it.\n• Applications on EC2 should get temporary credentials from an IAM role. Keys in source code are easily leaked, for example through a public code repository.",
    service: "AWS IAM best practices"
  },
  {
    id: 53,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company runs a self-managed database on an Amazon EC2 instance. The database needs persistent block storage that keeps its data when the instance is stopped and started again. Which storage option should the company use?",
    options: [
      "Amazon Elastic Block Store (Amazon EBS)",
      "EC2 instance store",
      "Amazon S3 Glacier Flexible Retrieval",
      "Amazon S3 Standard"
    ],
    answer: [0],
    explanation: "Amazon EBS provides persistent block-level storage volumes that you attach to EC2 instances in the same Availability Zone. An EBS volume exists independently of the instance's running state, so its data survives when the instance is stopped and started. EBS is a common choice for databases, file systems, and boot volumes.\n\nWhy the others are wrong:\n• Instance store is temporary block storage on disks physically attached to the host. Its data is lost when the instance is stopped, hibernated, or terminated.\n• Amazon S3 and S3 Glacier are object storage services accessed over an API. They are not block devices that a database engine can use as a disk, and Glacier is designed for archives that are rarely accessed.",
    service: "Amazon EBS"
  },
  {
    id: 54,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A finance manager wants to see how the company's AWS spending has changed over the last 12 months, broken down by service, and to get a forecast of next month's costs. Which AWS tool should the manager use?",
    options: [
      "AWS Pricing Calculator",
      "AWS Cost Explorer",
      "AWS Trusted Advisor",
      "AWS Artifact"
    ],
    answer: [1],
    explanation: "AWS Cost Explorer lets you visualize, understand, and manage your AWS costs and usage over time. You can filter and group costs (for example, by service, account, or tag), view historical data, and see a forecast of future spending based on past usage.\n\nWhy the others are wrong:\n• AWS Pricing Calculator estimates the cost of workloads you plan to build. It does not show your actual past spending.\n• AWS Trusted Advisor gives best-practice recommendations, including some cost-saving checks, but it does not provide historical cost reports or forecasts.\n• AWS Artifact gives access to AWS compliance reports and agreements.",
    service: "AWS Cost Explorer"
  },
  {
    id: 55,
    domain: "Security and Compliance",
    type: "single",
    question: "A company has 30 AWS accounts managed with AWS Organizations. Employees should sign in once with their existing corporate credentials and then access the accounts and business applications they are assigned to. Which AWS service should the company use?",
    options: [
      "Amazon Cognito",
      "AWS Directory Service",
      "AWS IAM Identity Center",
      "AWS Secrets Manager"
    ],
    answer: [2],
    explanation: "AWS IAM Identity Center (the successor to AWS Single Sign-On) is the recommended way to manage workforce access to multiple AWS accounts and applications. It integrates with AWS Organizations and can connect to an existing identity provider, so employees sign in once and see the accounts and permission sets assigned to them.\n\nWhy the others are wrong:\n• Amazon Cognito adds sign-up and sign-in to your own web and mobile applications for their customers. It is not used to give employees access to AWS accounts.\n• AWS Directory Service provides managed Microsoft Active Directory. It can act as an identity source, but on its own it does not give single sign-on across AWS accounts.\n• AWS Secrets Manager stores and rotates secrets such as database passwords.",
    service: "AWS IAM Identity Center"
  },
  {
    id: 56,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company wants to reduce the environmental impact of its workloads on AWS. It plans to choose Regions based on their energy mix, use managed services, and remove resources that are no longer used. Which pillar of the AWS Well-Architected Framework focuses on these goals?",
    options: [
      "Sustainability",
      "Performance efficiency",
      "Cost optimization",
      "Operational excellence"
    ],
    answer: [0],
    explanation: "The sustainability pillar focuses on minimizing the environmental impact of running cloud workloads. Its design principles include understanding your impact, maximizing utilization, using managed services, and reducing the downstream impact of your workloads.\n\nWhy the others are wrong:\n• Performance efficiency is about using computing resources efficiently to meet requirements as demand and technology change.\n• Cost optimization is about avoiding unnecessary costs. Removing unused resources also saves money, but the goal described here is reducing environmental impact.\n• Operational excellence is about running and monitoring systems and continually improving processes.",
    service: "AWS Well-Architected Framework (sustainability pillar)"
  },
  {
    id: 57,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A web application runs on several Amazon EC2 instances across two Availability Zones. The company needs a single endpoint that spreads incoming requests across the instances and stops sending traffic to any instance that fails a health check. Which AWS service meets this requirement?",
    options: [
      "Amazon Route 53 Resolver",
      "AWS Global Accelerator custom routing",
      "Amazon API Gateway",
      "Elastic Load Balancing"
    ],
    answer: [3],
    explanation: "Elastic Load Balancing (for example, an Application Load Balancer) automatically distributes incoming traffic across multiple targets, such as EC2 instances, in one or more Availability Zones. It runs health checks and routes traffic only to healthy targets.\n\nWhy the others are wrong:\n• Route 53 Resolver answers DNS queries inside and between VPCs and on-premises networks. It does not balance traffic across instances.\n• Global Accelerator custom routing maps users to specific EC2 destinations, for example in multiplayer gaming. It is not the standard way to spread web traffic across a fleet.\n• Amazon API Gateway is used to create, publish, and manage APIs. It is not the usual front end for distributing traffic across a group of EC2 web servers.",
    service: "Elastic Load Balancing"
  },
  {
    id: 58,
    domain: "Security and Compliance",
    type: "single",
    question: "An application running on AWS connects to an Amazon RDS database by using a password. The security team wants the password stored securely and changed automatically every 30 days without updating the application code. Which AWS service should the company use?",
    options: [
      "AWS Secrets Manager",
      "AWS Certificate Manager (ACM)",
      "Amazon Macie",
      "AWS Key Management Service (AWS KMS)"
    ],
    answer: [0],
    explanation: "AWS Secrets Manager stores secrets such as database credentials and API keys, encrypts them, and can rotate them automatically on a schedule. It has built-in rotation support for Amazon RDS. The application retrieves the current secret at runtime with an API call, so no code change is needed when the password rotates.\n\nWhy the others are wrong:\n• ACM provisions and manages SSL/TLS certificates. It does not store database passwords.\n• Amazon Macie discovers sensitive data, such as personal information, in Amazon S3.\n• AWS KMS creates and manages encryption keys. Secrets Manager uses KMS to encrypt secrets, but KMS itself does not store or rotate database passwords.",
    service: "AWS Secrets Manager"
  },
  {
    id: 59,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company's operations team wants to follow the AWS Well-Architected Framework. They plan to define their infrastructure as code, make frequent, small changes that can be reversed easily, and learn from every operational failure. Which pillar do these practices belong to?",
    options: [
      "Security",
      "Reliability",
      "Performance efficiency",
      "Operational excellence"
    ],
    answer: [3],
    explanation: "The operational excellence pillar covers running and monitoring systems and continually improving processes. Its design principles include performing operations as code, making frequent, small, reversible changes, refining operations procedures often, anticipating failure, and learning from all operational failures.\n\nWhy the others are wrong:\n• The security pillar is about protecting data, systems, and assets, for example by applying security at all layers and enabling traceability.\n• The reliability pillar is about a workload performing its function correctly and recovering from failure.\n• The performance efficiency pillar is about using computing resources efficiently.",
    service: "AWS Well-Architected Framework (operational excellence pillar)"
  },
  {
    id: 60,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "When a customer places an order, an application must send the same order event at the same time to an email address, an AWS Lambda function, and an Amazon SQS queue. Which AWS service is designed for this publish/subscribe (fan-out) pattern?",
    options: [
      "Amazon Simple Notification Service (Amazon SNS)",
      "Amazon Data Firehose",
      "AWS Step Functions",
      "Amazon Simple Email Service (Amazon SES)"
    ],
    answer: [0],
    explanation: "Amazon SNS is a fully managed publish/subscribe messaging service. A publisher sends a message to an SNS topic once, and SNS pushes a copy to every subscriber of that topic, such as email addresses, Lambda functions, SQS queues, HTTP endpoints, and mobile devices.\n\nWhy the others are wrong:\n• Amazon Data Firehose (formerly Amazon Kinesis Data Firehose) loads streaming data into destinations such as Amazon S3 and Amazon Redshift. It is not a fan-out notification service.\n• AWS Step Functions coordinates the steps of a workflow. It is not designed to broadcast one message to many subscribers.\n• Amazon SES sends email only. It cannot deliver the event to Lambda or SQS.",
    service: "Amazon SNS"
  },
  {
    id: 61,
    domain: "Security and Compliance",
    type: "single",
    question: "A company needs to add user sign-up and sign-in to its mobile app. Customers should also be able to sign in with their existing social media accounts. Which AWS service should the company use?",
    options: [
      "AWS IAM Identity Center",
      "AWS Identity and Access Management (IAM) users",
      "Amazon Cognito",
      "AWS Organizations"
    ],
    answer: [2],
    explanation: "Amazon Cognito provides user sign-up, sign-in, and access control for web and mobile applications. It scales to millions of users and supports sign-in through social identity providers (such as Google, Apple, Facebook, and Amazon) and enterprise providers through SAML and OpenID Connect.\n\nWhy the others are wrong:\n• IAM Identity Center manages workforce (employee) access to AWS accounts and business applications, not end-customer sign-in for your app.\n• IAM users are identities for people and workloads that need access to your AWS account. They are not meant to represent millions of app customers.\n• AWS Organizations centrally manages multiple AWS accounts.",
    service: "Amazon Cognito"
  },
  {
    id: 62,
    domain: "Cloud Concepts",
    type: "multiple",
    question: "A company wants to follow the design principles of the cost optimization pillar of the AWS Well-Architected Framework. Which of the following are design principles of this pillar?",
    options: [
      "Provision resources for peak capacity at all times",
      "Adopt a consumption model and pay only for the resources you need",
      "Buy hardware up front to lock in prices",
      "Analyze and attribute expenditure to the teams and workloads that cause it",
      "Avoid managed services so that you do not pay AWS management fees"
    ],
    answer: [1, 3],
    explanation: "The cost optimization pillar's design principles are: implement cloud financial management, adopt a consumption model, measure overall efficiency, stop spending money on undifferentiated heavy lifting, and analyze and attribute expenditure.\n\nWhy the others are wrong:\n• Provisioning for peak all the time leaves resources idle and wastes money. The cloud lets you scale with demand.\n• Buying hardware up front is the on-premises capital expense model the cloud replaces.\n• Managed services often lower total cost because AWS takes over undifferentiated heavy lifting such as patching and backups. Avoiding them is the opposite of the 'stop spending money on undifferentiated heavy lifting' principle.",
    service: "AWS Well-Architected Framework (cost optimization pillar)"
  },
  {
    id: 63,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company is moving a MySQL database to AWS. It wants a fully managed, MySQL-compatible relational database that stores six copies of its data across three Availability Zones and offers higher throughput than standard MySQL. Which service should the company choose?",
    options: [
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon DocumentDB",
      "Amazon Neptune"
    ],
    answer: [1],
    explanation: "Amazon Aurora is a fully managed relational database engine compatible with MySQL and PostgreSQL. Aurora's storage layer automatically keeps six copies of your data across three Availability Zones, and AWS states it delivers up to five times the throughput of standard MySQL. Existing MySQL applications and tools work with little or no change.\n\nWhy the others are wrong:\n• Amazon DynamoDB is a NoSQL key-value and document database. It is not MySQL-compatible.\n• Amazon DocumentDB is a document database compatible with MongoDB workloads.\n• Amazon Neptune is a graph database for highly connected data such as social networks.",
    service: "Amazon Aurora"
  },
  {
    id: 64,
    domain: "Security and Compliance",
    type: "single",
    question: "A company wants to add a layer of network protection that applies to an entire subnet in its VPC. The rules must be able to explicitly DENY traffic from a specific IP address range. Return traffic is not automatically allowed. Which feature should the company use?",
    options: [
      "Security groups",
      "Network access control lists (network ACLs)",
      "AWS Shield Standard",
      "Route tables"
    ],
    answer: [1],
    explanation: "Network ACLs act as a firewall at the subnet level. They support both allow and deny rules, which makes it possible to block a specific IP address range. Network ACLs are stateless: return traffic must be allowed explicitly by a rule.\n\nWhy the others are wrong:\n• Security groups apply to individual resources (network interfaces), support allow rules only, and are stateful, so return traffic is allowed automatically.\n• AWS Shield Standard protects against common DDoS attacks. It does not let you write your own allow or deny rules for a subnet.\n• Route tables decide where network traffic is directed. They do not filter traffic by allow or deny rules.",
    service: "Network ACLs"
  },
  {
    id: 65,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A gaming website runs the same database queries for leaderboard data thousands of times per second. The company wants to reduce load on the database and return results in microseconds by keeping frequently read data in memory. Which AWS service should the company use?",
    options: [
      "Amazon S3 Transfer Acceleration",
      "Amazon EBS Provisioned IOPS volumes",
      "Amazon ElastiCache",
      "Amazon Redshift"
    ],
    answer: [2],
    explanation: "Amazon ElastiCache is a fully managed in-memory caching service compatible with Valkey, Redis OSS, and Memcached. Placing a cache in front of a database serves repeated reads from memory with microsecond latency and reduces the load on the database. Sorted-set data structures in Valkey and Redis OSS are a common choice for leaderboards.\n\nWhy the others are wrong:\n• S3 Transfer Acceleration speeds up uploads to Amazon S3 over long distances. It has nothing to do with caching database queries.\n• Provisioned IOPS EBS volumes give consistent disk performance, but data is still read from disk rather than served from an in-memory cache.\n• Amazon Redshift is a data warehouse for analytics on large datasets, not a low-latency cache for an application.",
    service: "Amazon ElastiCache"
  },
  {
    id: 66,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A company has several departments that share one AWS account. The finance team wants to see costs for each department in AWS Cost Explorer. What should the company do?",
    options: [
      "Create a separate VPC for each department",
      "Use a different AWS Region for each department",
      "Open an AWS Support case each month to request a breakdown",
      "Apply a tag such as Department to resources and activate it as a cost allocation tag"
    ],
    answer: [3],
    explanation: "Cost allocation tags let you organize and track AWS costs. After you tag resources (for example, Department=Marketing) and activate the tag key as a cost allocation tag in the Billing and Cost Management console, you can filter and group costs by that tag in AWS Cost Explorer and in cost and usage reports.\n\nWhy the others are wrong:\n• A VPC is a network boundary. Creating one per department does not produce a cost breakdown by department.\n• Splitting departments across Regions adds complexity and latency and still does not label costs by department.\n• AWS Support does not prepare custom cost breakdowns for you. Tagging is the self-service way to attribute costs.",
    service: "Cost allocation tags"
  },
  {
    id: 67,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company is moving an on-premises Oracle database to Amazon Aurora PostgreSQL. The source database must stay fully operational during the migration to keep downtime to a minimum. Which AWS service is designed for this?",
    options: [
      "AWS Database Migration Service (AWS DMS)",
      "AWS DataSync",
      "AWS Backup",
      "AWS Application Discovery Service"
    ],
    answer: [0],
    explanation: "AWS DMS migrates databases to AWS quickly and securely. The source database stays fully operational during the migration, and DMS can continuously replicate ongoing changes so the cut-over causes minimal downtime. It supports both homogeneous migrations (for example, Oracle to Oracle) and heterogeneous migrations (for example, Oracle to Aurora PostgreSQL). For heterogeneous migrations, DMS Schema Conversion or the AWS Schema Conversion Tool converts the schema.\n\nWhy the others are wrong:\n• AWS DataSync moves files and objects between storage systems, such as NFS shares and Amazon S3. It does not migrate a live database engine.\n• AWS Backup centralizes and automates backups. It is not a database migration tool.\n• AWS Application Discovery Service collects information about on-premises servers to help plan a migration. It does not move data.",
    service: "AWS Database Migration Service (AWS DMS)"
  },
  {
    id: 68,
    domain: "Security and Compliance",
    type: "single",
    question: "A company wants to enable HTTPS on its Application Load Balancer. It needs a public SSL/TLS certificate that renews automatically. Which AWS service provides this?",
    options: [
      "AWS Key Management Service (AWS KMS)",
      "AWS CloudHSM",
      "AWS Secrets Manager",
      "AWS Certificate Manager (ACM)"
    ],
    answer: [3],
    explanation: "AWS Certificate Manager provisions, manages, and deploys public and private SSL/TLS certificates for use with AWS services such as Elastic Load Balancing, Amazon CloudFront, and Amazon API Gateway. Public certificates issued by ACM for these integrated services are free, and ACM renews them automatically. Certificates protect data in transit.\n\nWhy the others are wrong:\n• AWS KMS manages encryption keys, mostly for data at rest. It does not issue SSL/TLS certificates.\n• AWS CloudHSM provides dedicated hardware security modules for keys you control. It does not issue public certificates for a load balancer.\n• AWS Secrets Manager stores and rotates secrets such as passwords. It does not issue or renew certificates.",
    service: "AWS Certificate Manager (ACM)"
  },
  {
    id: 69,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company has run out of storage space in its on-premises file servers. Users must keep accessing files through the standard SMB protocol, while the files themselves are stored durably in Amazon S3 and recently used files are cached locally. Which AWS service meets these requirements?",
    options: [
      "AWS Storage Gateway",
      "Amazon EBS",
      "AWS Outposts",
      "Amazon FSx for Lustre"
    ],
    answer: [0],
    explanation: "AWS Storage Gateway is a hybrid cloud storage service that gives on-premises applications access to virtually unlimited cloud storage. Amazon S3 File Gateway presents a file share over SMB or NFS, stores the files as objects in Amazon S3, and keeps a local cache of recently used data for low-latency access.\n\nWhy the others are wrong:\n• Amazon EBS volumes attach to EC2 instances in AWS. On-premises file servers cannot use them as a file share.\n• AWS Outposts brings AWS infrastructure into your data center. It is far more than is needed to extend file storage, and it is not designed to present S3 as an SMB share.\n• Amazon FSx for Lustre is a high-performance file system for compute-intensive workloads such as HPC and machine learning. It does not provide an SMB share with a local cache.",
    service: "AWS Storage Gateway"
  },
  {
    id: 70,
    domain: "Security and Compliance",
    type: "single",
    question: "Which statement about AWS Shield Standard is correct?",
    options: [
      "Customers must subscribe to it and pay a monthly fee",
      "It is automatically enabled for all AWS customers at no additional cost",
      "It includes 24/7 access to the Shield Response Team",
      "It protects web applications from SQL injection and cross-site scripting"
    ],
    answer: [1],
    explanation: "AWS Shield Standard is turned on automatically for every AWS customer at no additional charge. It defends against the most common network-layer and transport-layer DDoS attacks targeting your websites and applications.\n\nWhy the others are wrong:\n• A paid subscription is required for AWS Shield Advanced, not Shield Standard.\n• Access to the Shield Response Team (SRT) is a Shield Advanced feature.\n• Protection from SQL injection and cross-site scripting is provided by AWS WAF, which filters web requests at the application layer.",
    service: "AWS Shield Standard"
  },
  {
    id: 71,
    domain: "Cloud Concepts",
    type: "single",
    question: "In an e-commerce application, the web tier sends orders directly to the order-processing tier. When the order-processing tier slows down, the web tier also fails. Which design principle should the company apply to fix this?",
    options: [
      "Use a single, larger instance for both tiers",
      "Move both tiers into the same Availability Zone",
      "Loosely couple the tiers, for example by placing an Amazon SQS queue between them",
      "Store all orders in Amazon S3 Glacier Deep Archive"
    ],
    answer: [2],
    explanation: "Loose coupling reduces dependencies between components so that a failure or slowdown in one component does not cascade to others. With an Amazon SQS queue in between, the web tier writes orders to the queue and returns immediately, and the order-processing tier reads from the queue at its own pace. Messages wait in the queue until they are processed.\n\nWhy the others are wrong:\n• A single larger instance creates a single point of failure and couples the tiers even more tightly.\n• Putting both tiers in one Availability Zone reduces availability and does not remove the dependency between them.\n• S3 Glacier Deep Archive is long-term archive storage with retrieval times measured in hours. It is not a way to pass orders between tiers.",
    service: "Loose coupling (Amazon SQS)"
  },
  {
    id: 72,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A factory needs to run AWS compute and database services inside its own building, because its applications require single-digit millisecond latency to on-premises equipment. The company wants to use the same AWS APIs and tools it uses in the cloud. Which AWS service should it use?",
    options: [
      "AWS Wavelength",
      "Amazon CloudFront",
      "AWS Local Zones",
      "AWS Outposts"
    ],
    answer: [3],
    explanation: "AWS Outposts is a fully managed service that delivers AWS infrastructure, services, APIs, and tools to virtually any on-premises or edge location. It suits workloads that need low-latency access to on-premises systems, local data processing, or data residency.\n\nWhy the others are wrong:\n• AWS Wavelength embeds AWS compute in telecommunication providers' 5G networks for mobile applications. It is not installed in the customer's building.\n• Amazon CloudFront is a content delivery network that caches content at edge locations. It does not run databases inside a factory.\n• AWS Local Zones place AWS compute close to large population centers, but they are AWS-operated sites, not equipment inside the customer's facility.",
    service: "AWS Outposts"
  },
  {
    id: 73,
    domain: "Security and Compliance",
    type: "single",
    question: "A company must prove to auditors that all of its Amazon EBS volumes are encrypted and must be notified when a new unencrypted volume is created. The company also wants to see the configuration history of each volume. Which AWS service should it use?",
    options: [
      "AWS Config",
      "Amazon Inspector",
      "AWS CloudTrail Lake",
      "Amazon GuardDuty"
    ],
    answer: [0],
    explanation: "AWS Config continuously records the configuration of your AWS resources and keeps a history of changes. AWS Config rules (including AWS managed rules such as one that checks whether EBS volumes are encrypted) evaluate resources against your desired settings and flag non-compliant resources, and you can send notifications when compliance changes.\n\nWhy the others are wrong:\n• Amazon Inspector scans workloads such as EC2 instances, container images, and Lambda functions for software vulnerabilities and unintended network exposure. It does not track EBS encryption compliance.\n• CloudTrail Lake lets you query API activity. It shows who called an API, but it does not continuously evaluate resource configurations against rules.\n• Amazon GuardDuty detects threats such as compromised credentials and malicious activity. It does not evaluate configuration compliance.",
    service: "AWS Config"
  },
  {
    id: 74,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A small development team wants to deploy a Java web application on AWS. The team wants to upload its code and have AWS automatically handle capacity provisioning, load balancing, scaling, and health monitoring, while still allowing access to the underlying resources if needed. Which service should the team use?",
    options: [
      "Amazon Lightsail",
      "AWS Elastic Beanstalk",
      "AWS CodeCommit",
      "Amazon EC2 with a manually configured fleet"
    ],
    answer: [1],
    explanation: "AWS Elastic Beanstalk lets you deploy web applications written in Java, .NET, PHP, Node.js, Python, Ruby, Go, and Docker. You upload your code, and Elastic Beanstalk automatically handles deployment, capacity provisioning, load balancing, auto scaling, and health monitoring. You keep full control of the underlying AWS resources, and there is no additional charge for Elastic Beanstalk itself.\n\nWhy the others are wrong:\n• Amazon Lightsail offers simple virtual private servers at a fixed monthly price. It is good for simple workloads, but it does not provide the same automatic deployment, scaling, and health management for an uploaded application.\n• AWS CodeCommit is a source control service. It stores code but does not deploy or run it.\n• A manually configured EC2 fleet means the team has to set up load balancing, scaling, and monitoring themselves.",
    service: "AWS Elastic Beanstalk"
  },
  {
    id: 75,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company keeps sensitive customer records in its own data center for regulatory reasons, but runs its public website and analytics on AWS. The two environments are connected. Which cloud deployment model is the company using?",
    options: [
      "Public cloud (cloud-native)",
      "Private cloud",
      "Hybrid",
      "Multi-Region"
    ],
    answer: [2],
    explanation: "A hybrid deployment connects cloud-based resources with infrastructure that is not in the cloud, such as an on-premises data center. Companies often choose hybrid when regulations or legacy systems require some workloads to stay on premises.\n\nWhy the others are wrong:\n• A public (cloud-native) deployment runs all parts of the application in the cloud.\n• A private cloud (on-premises) deployment uses virtualization and resource-management tools in the company's own data center only.\n• Multi-Region is an architecture choice within the cloud, not a deployment model that combines cloud and on-premises infrastructure.",
    service: "Cloud deployment models"
  },
  {
    id: 76,
    domain: "Security and Compliance",
    type: "single",
    question: "Amazon GuardDuty has flagged suspicious activity from one of a company's EC2 instances. The security team wants to analyze and visualize related data, such as API calls and network flows, to find the root cause and the scope of the issue. Which AWS service is designed for this investigation?",
    options: [
      "AWS Trusted Advisor",
      "AWS Audit Manager",
      "AWS Firewall Manager",
      "Amazon Detective"
    ],
    answer: [3],
    explanation: "Amazon Detective automatically collects log data from sources such as AWS CloudTrail, VPC Flow Logs, and Amazon GuardDuty findings. It uses machine learning and graph analysis to build interactive visualizations that help you investigate the root cause of a potential security issue and see which resources were involved.\n\nWhy the others are wrong:\n• Trusted Advisor checks your account against best practices. It does not investigate security incidents.\n• AWS Audit Manager collects evidence to help you prepare for audits.\n• AWS Firewall Manager centrally manages firewall rules across accounts. It does not analyze an incident.",
    service: "Amazon Detective"
  },
  {
    id: 77,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company already runs its containerized applications on Kubernetes in its own data center. It wants to move them to AWS without changing its Kubernetes tooling, and it does not want to manage the Kubernetes control plane. Which AWS service should it use?",
    options: [
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "Amazon Elastic Container Registry (Amazon ECR)",
      "AWS Batch",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    answer: [0],
    explanation: "Amazon EKS is a managed Kubernetes service. AWS runs and scales the Kubernetes control plane across multiple Availability Zones, and EKS is conformant with upstream Kubernetes, so existing tools and applications work without modification.\n\nWhy the others are wrong:\n• Amazon ECR is a container image registry. It stores images but does not run or orchestrate containers.\n• AWS Batch runs batch computing jobs. It is not a Kubernetes service.\n• Amazon ECS is AWS's own container orchestration service. It runs containers well, but it does not use Kubernetes APIs or tooling.",
    service: "Amazon EKS"
  },
  {
    id: 78,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A company wants to find, buy, and deploy third-party software, such as a firewall appliance and a monitoring tool, that runs on AWS. It wants the charges to appear on its AWS bill. Where should the company look?",
    options: [
      "AWS Artifact",
      "AWS Marketplace",
      "AWS Service Catalog",
      "AWS re:Post"
    ],
    answer: [1],
    explanation: "AWS Marketplace is a curated digital catalog where you can find, test, buy, and deploy software, data, and services from third-party sellers that run on AWS. Purchases are billed through your AWS account and appear on your AWS bill.\n\nWhy the others are wrong:\n• AWS Artifact provides AWS compliance reports and agreements.\n• AWS Service Catalog lets an organization publish its own approved list of IT services (such as CloudFormation templates) for its users. It is not a store for buying third-party software.\n• AWS re:Post is a community question-and-answer site.",
    service: "AWS Marketplace"
  },
  {
    id: 79,
    domain: "Security and Compliance",
    type: "multiple",
    question: "A company runs its application on AWS Lambda. Under the AWS shared responsibility model, which of the following are the company's responsibilities?",
    options: [
      "Patching the operating system that the functions run on",
      "Writing secure function code",
      "Maintaining the physical servers that run the functions",
      "Configuring the IAM permissions that the functions use",
      "Scaling the number of servers when requests increase"
    ],
    answer: [1, 3],
    explanation: "With a serverless service like Lambda, AWS manages more of the stack, but the customer is still responsible for security IN the cloud: the function code, the data it handles, and the IAM permissions (for example, the execution role) that control what the function can access.\n\nWhy the others are wrong:\n• AWS patches the operating system and the managed runtimes that Lambda functions run on.\n• AWS is responsible for the physical security and maintenance of its data centers and servers.\n• Lambda scales automatically. Customers do not provision or scale the servers.",
    service: "AWS shared responsibility model (AWS Lambda)"
  },
  {
    id: 80,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "An operations team manages hundreds of Amazon EC2 instances and on-premises servers. They want to apply operating system patches on a schedule and open shell sessions on the instances without opening inbound SSH ports or managing SSH keys. Which AWS service should they use?",
    options: [
      "AWS Config",
      "AWS OpsWorks",
      "AWS Systems Manager",
      "Amazon EC2 Instance Connect Endpoint"
    ],
    answer: [2],
    explanation: "AWS Systems Manager is an operations hub for managing nodes on AWS and on premises. Patch Manager automates OS patching on a schedule, and Session Manager provides secure, auditable shell access to managed nodes without opening inbound ports, using bastion hosts, or managing SSH keys.\n\nWhy the others are wrong:\n• AWS Config records and evaluates resource configurations. It does not patch servers or open shell sessions.\n• AWS OpsWorks was a configuration management service using Chef and Puppet, and it has reached end of life. It did not provide port-free shell access.\n• EC2 Instance Connect Endpoint lets you connect to instances in private subnets, but it still uses SSH or RDP and does not patch servers or manage on-premises machines.",
    service: "AWS Systems Manager"
  },
  {
    id: 81,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company uses commercial database software that is licensed per physical CPU core. It wants to bring its existing licenses to AWS and needs visibility into the sockets and cores of the physical server its instances run on. Which EC2 option should the company use?",
    options: [
      "Spot Instances",
      "Dedicated Hosts",
      "On-Demand Instances on shared tenancy",
      "Compute Savings Plans"
    ],
    answer: [1],
    explanation: "An Amazon EC2 Dedicated Host is a physical server fully dedicated to your use. It gives you visibility and control over the number of sockets and physical cores, which lets you use existing per-socket, per-core, or per-VM software licenses (bring your own license, BYOL) and meet compliance requirements.\n\nWhy the others are wrong:\n• Spot Instances use spare capacity at a discount and can be interrupted. They do not expose physical cores for licensing.\n• Shared-tenancy On-Demand Instances may run on hardware shared with other customers, and you cannot see or control the physical cores.\n• Compute Savings Plans are a pricing model, not a tenancy option. They do not give visibility into physical hardware.",
    service: "Amazon EC2 Dedicated Hosts (licensing)"
  },
  {
    id: 82,
    domain: "Security and Compliance",
    type: "single",
    question: "A company uses AWS Organizations and wants to centrally configure AWS WAF rules and security group policies across all of its accounts, so that new accounts and resources are protected automatically. Which AWS service should it use?",
    options: [
      "AWS Firewall Manager",
      "AWS Network Firewall",
      "AWS Shield Standard",
      "Amazon VPC security groups"
    ],
    answer: [0],
    explanation: "AWS Firewall Manager is a security management service for centrally configuring and managing firewall rules across the accounts and applications in AWS Organizations. It can apply AWS WAF rules, AWS Shield Advanced protections, VPC security group policies, AWS Network Firewall policies, and more, and it automatically applies them to new accounts and resources as they are added.\n\nWhy the others are wrong:\n• AWS Network Firewall is a managed network firewall for VPCs. On its own it is deployed per VPC; Firewall Manager is what manages it centrally across accounts.\n• AWS Shield Standard provides basic DDoS protection. It does not manage WAF or security group rules.\n• Security groups are configured per resource and per account. They do not provide central management across an organization.",
    service: "AWS Firewall Manager"
  },
  {
    id: 83,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company wants to receive an email when the average CPU utilization of an Amazon EC2 instance stays above 80% for 15 minutes. Which combination of AWS services should it use?",
    options: [
      "AWS CloudTrail and Amazon SQS",
      "AWS Config and Amazon SES",
      "Amazon Inspector and AWS Lambda",
      "Amazon CloudWatch alarm and Amazon SNS"
    ],
    answer: [3],
    explanation: "Amazon CloudWatch collects metrics such as EC2 CPU utilization. A CloudWatch alarm watches a metric and changes state when it crosses a threshold for a given number of periods. The alarm can send a notification to an Amazon SNS topic, and SNS emails the subscribers.\n\nWhy the others are wrong:\n• CloudTrail records API calls, not performance metrics, and SQS is a queue that does not send email.\n• AWS Config tracks configuration changes, not CPU utilization.\n• Amazon Inspector scans for vulnerabilities. It does not monitor CPU utilization.",
    service: "Amazon CloudWatch alarms"
  },
  {
    id: 84,
    domain: "Cloud Concepts",
    type: "single",
    question: "After moving to AWS, a company finds that many of its EC2 instances use less than 10% of their CPU and memory most of the time. Which cost optimization practice should the company apply FIRST?",
    options: [
      "Buy a 3-year Reserved Instance for every existing instance",
      "Move all instances to a Region with lower prices",
      "Rightsize the instances to smaller instance types that match the actual workload",
      "Add more instances behind a load balancer"
    ],
    answer: [2],
    explanation: "Rightsizing means matching instance types and sizes to the actual performance and capacity needs of the workload. Moving consistently under-used instances to smaller (and cheaper) types is one of the quickest ways to cut costs. AWS Compute Optimizer and Cost Explorer can give rightsizing recommendations.\n\nWhy the others are wrong:\n• Committing to Reserved Instances for oversized instances locks in paying for capacity the company does not need. Rightsize first, then commit.\n• Changing Regions can affect latency and data residency and does not address the oversized instances.\n• Adding more instances increases cost when the existing ones are already under-used.",
    service: "Rightsizing"
  },
  {
    id: 85,
    domain: "Security and Compliance",
    type: "single",
    question: "A company wants to find out which of its Amazon S3 buckets, IAM roles, and KMS keys can be accessed by principals outside its AWS organization. Which AWS feature identifies this unintended external access?",
    options: [
      "IAM credential report",
      "IAM Access Analyzer",
      "AWS Organizations consolidated billing",
      "Amazon CloudWatch Logs Insights"
    ],
    answer: [1],
    explanation: "IAM Access Analyzer uses automated reasoning to analyze resource-based policies and identify resources, such as S3 buckets, IAM roles, and KMS keys, that are shared with an external entity outside your zone of trust (your account or organization). It can also help find unused access and validate policies against best practices.\n\nWhy the others are wrong:\n• The IAM credential report lists users and the status of their credentials (passwords, access keys, MFA). It does not analyze which resources are shared externally.\n• Consolidated billing combines charges from multiple accounts. It has no role in access analysis.\n• CloudWatch Logs Insights queries log data. It does not analyze resource policies for external access.",
    service: "IAM Access Analyzer"
  },
  {
    id: 86,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A media company wants to automatically detect objects, scenes, and unsafe content in millions of user-uploaded images without building its own machine learning models. Which AWS service should it use?",
    options: [
      "Amazon Rekognition",
      "Amazon Textract",
      "Amazon Polly",
      "Amazon SageMaker AI"
    ],
    answer: [0],
    explanation: "Amazon Rekognition is a pre-trained computer vision service. Through a simple API it can identify objects, people, text, scenes, and activities in images and videos, and it can detect inappropriate or unsafe content. No machine learning expertise is required.\n\nWhy the others are wrong:\n• Amazon Textract extracts text, handwriting, and data from scanned documents. It is not designed to label objects and scenes in photos.\n• Amazon Polly converts text into lifelike speech.\n• Amazon SageMaker AI is for building, training, and deploying your own machine learning models, which is exactly what the company wants to avoid.",
    service: "Amazon Rekognition"
  },
  {
    id: 87,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A company runs an Amazon RDS database that must be available 24 hours a day for at least the next three years. The database size and instance type will not change. Which pricing option will provide the LARGEST savings compared to On-Demand pricing?",
    options: [
      "Spot Instances",
      "On-Demand pricing with per-second billing",
      "A 1-year Reserved Instance with no upfront payment",
      "A 3-year Reserved Instance with all upfront payment"
    ],
    answer: [3],
    explanation: "Reserved Instances give a significant discount compared to On-Demand pricing in exchange for a 1-year or 3-year commitment. For RIs, longer terms and more payment up front give larger discounts, so a 3-year, all-upfront RI provides the biggest savings for a steady-state workload that will run continuously.\n\nWhy the others are wrong:\n• Spot Instances are not offered for Amazon RDS, and Spot capacity can be interrupted, which does not suit a database that must always be available.\n• On-Demand pricing has no commitment and therefore no discount.\n• A 1-year RI with no upfront payment saves money, but less than a 3-year all-upfront RI.",
    service: "Reserved Instances"
  },
  {
    id: 88,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company currently runs PostgreSQL on Amazon EC2 instances and spends many hours each month on backups, patching, and failover testing. It wants to spend that time on its own application instead. What should it do?",
    options: [
      "Move the database to Amazon RDS, a managed database service",
      "Move the database to larger EC2 instances",
      "Move the database back to an on-premises data center",
      "Run the database on EC2 Spot Instances"
    ],
    answer: [0],
    explanation: "Managed services such as Amazon RDS shift undifferentiated heavy lifting to AWS. RDS automates time-consuming administration tasks such as hardware provisioning, database setup, patching, and backups, and it offers Multi-AZ deployments with automatic failover. The team's time is freed for work that differentiates the business, which is a key economic benefit of the cloud.\n\nWhy the others are wrong:\n• Larger EC2 instances add capacity, but the team still has to perform all of the administration tasks.\n• Moving back on premises adds data center work rather than removing it.\n• Spot Instances can be interrupted at short notice and do not reduce the administration work.",
    service: "Managed services (Amazon RDS)"
  },
  {
    id: 89,
    domain: "Security and Compliance",
    type: "single",
    question: "A company is preparing for a compliance audit. It wants to continuously and automatically collect evidence from its AWS usage and map it to the controls of a framework such as PCI DSS, so that preparing for audits takes less manual work. Which AWS service should it use?",
    options: [
      "AWS Artifact",
      "AWS Audit Manager",
      "Amazon Macie",
      "AWS Trusted Advisor"
    ],
    answer: [1],
    explanation: "AWS Audit Manager continuously audits your AWS usage to simplify how you assess risk and compliance with regulations and industry standards. It automatically collects evidence and organizes it according to prebuilt frameworks (such as PCI DSS, GDPR, and HIPAA) or custom frameworks, producing audit-ready reports.\n\nWhy the others are wrong:\n• AWS Artifact provides AWS's own compliance reports (for example, SOC reports) and agreements. It does not collect evidence about the customer's own resources.\n• Amazon Macie discovers and protects sensitive data in Amazon S3.\n• Trusted Advisor provides best-practice checks. It does not map evidence to compliance framework controls.",
    service: "AWS Audit Manager"
  },
  {
    id: 90,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A company runs a multiplayer game that uses UDP. Players around the world see high and inconsistent latency. The company wants to route player traffic onto the AWS global network as close to the players as possible and give them two static IP addresses to connect to. Which AWS service should it use?",
    options: [
      "Amazon CloudFront",
      "Amazon Route 53 latency-based routing",
      "AWS Global Accelerator",
      "AWS Direct Connect"
    ],
    answer: [2],
    explanation: "AWS Global Accelerator improves the availability and performance of applications with global users. It provides static anycast IP addresses, sends user traffic into the AWS global network at the nearest edge location, and routes it to the best healthy endpoint. It works for TCP and UDP traffic, which makes it a good fit for gaming, IoT, and VoIP.\n\nWhy the others are wrong:\n• Amazon CloudFront is a content delivery network that caches HTTP and HTTPS content. It is not designed for UDP game traffic.\n• Route 53 latency-based routing directs DNS queries to the Region with the lowest latency, but traffic still travels over the public internet and it does not provide static IP addresses.\n• AWS Direct Connect is a private connection between a company's own network and AWS. It does not help players connect from the internet.",
    service: "AWS Global Accelerator"
  },
  {
    id: 91,
    domain: "Cloud Concepts",
    type: "single",
    question: "A solutions architect wants to review a workload against the best practices of the AWS Well-Architected Framework, record the results, and track improvement plans over time. Which AWS resource should the architect use?",
    options: [
      "AWS Trusted Advisor",
      "AWS Compute Optimizer",
      "AWS Health Dashboard",
      "AWS Well-Architected Tool"
    ],
    answer: [3],
    explanation: "The AWS Well-Architected Tool is a service in the AWS Management Console that helps you review the state of your workloads and compare them to the latest AWS architectural best practices. It asks questions for each pillar, highlights high-risk and medium-risk issues, and helps you create and track improvement plans. It is available at no additional charge.\n\nWhy the others are wrong:\n• Trusted Advisor runs automated checks against your account (for example, cost and security checks). It does not lead you through a full Well-Architected review.\n• AWS Compute Optimizer recommends the best-sized compute resources based on usage. It covers only part of one topic.\n• The AWS Health Dashboard shows events and service issues that may affect your AWS resources.",
    service: "AWS Well-Architected Tool"
  },
  {
    id: 92,
    domain: "Security and Compliance",
    type: "single",
    question: "A security team wants to run a penetration test against the company's own Amazon EC2 instances and Amazon RDS databases. What must the team do according to AWS policy?",
    options: [
      "Submit an approval request to AWS Support at least two weeks in advance",
      "Purchase the AWS Enterprise Support plan first",
      "Nothing extra: penetration testing of these services is permitted without prior approval, as long as the team follows the AWS penetration testing policy",
      "Ask the AWS Shield Response Team to run the test on the company's behalf"
    ],
    answer: [2],
    explanation: "AWS customers can carry out security assessments and penetration tests against their own AWS infrastructure without prior approval for a list of permitted services, which includes Amazon EC2 and Amazon RDS. The test must follow the AWS policy. Some activities, such as denial-of-service (DoS) testing, are covered by separate rules.\n\nWhy the others are wrong:\n• Prior approval is not required for the permitted services.\n• Penetration testing is not tied to any AWS Support plan.\n• The Shield Response Team helps Shield Advanced customers during DDoS attacks. It does not run penetration tests for customers.",
    service: "AWS penetration testing policy"
  },
  {
    id: 93,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "Amazon EC2 instances in a private subnet need to download software updates from the internet. The instances must NOT be reachable by connections that start from the internet. What should the company add to its VPC?",
    options: [
      "A NAT gateway in a public subnet",
      "An Elastic IP address attached to each instance",
      "A virtual private gateway",
      "VPC peering with another VPC"
    ],
    answer: [0],
    explanation: "A NAT gateway lets instances in a private subnet start outbound connections to the internet (for example, to download updates) while preventing the internet from starting connections to those instances. The NAT gateway is placed in a public subnet that has a route to an internet gateway, and the private subnet's route table sends internet-bound traffic to it.\n\nWhy the others are wrong:\n• Attaching an Elastic IP address to each instance makes them publicly addressable, which goes against the requirement.\n• A virtual private gateway is the VPC side of a Site-to-Site VPN connection to an on-premises network. It does not provide internet access.\n• VPC peering connects two VPCs privately. It does not give access to the internet.",
    service: "Amazon VPC (NAT gateway)"
  },
  {
    id: 94,
    domain: "Billing, Pricing, and Support",
    type: "multiple",
    question: "A company stores application logs in an Amazon S3 Standard bucket. Which of the following factors affect the company's S3 bill?",
    options: [
      "The amount of data stored and the storage class used",
      "Data transferred into S3 from the internet",
      "The number of IAM users that have access to the bucket",
      "The number and type of requests, such as PUT and GET requests",
      "The number of Availability Zones the customer selects for S3 Standard"
    ],
    answer: [0, 3],
    explanation: "Amazon S3 pricing is based mainly on the amount of data stored (per GB-month, with different prices for each storage class), on requests and data retrievals (for example, PUT, COPY, POST, LIST, and GET requests), on data transfer out of S3, and on optional management features.\n\nWhy the others are wrong:\n• Data transfer into Amazon S3 from the internet is free.\n• IAM users are free, and the number that can access a bucket does not change S3 charges.\n• Customers do not choose Availability Zones for S3 Standard. AWS automatically stores the data across at least three AZs in the Region.",
    service: "Amazon S3 pricing"
  },
  {
    id: 95,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A ride-sharing company needs to collect and process location updates from hundreds of thousands of vehicles in real time, so that its applications can react within seconds. Which AWS service is designed to ingest this kind of streaming data?",
    options: [
      "AWS Glue",
      "Amazon Kinesis Data Streams",
      "Amazon S3 Glacier Instant Retrieval",
      "Amazon EMR"
    ],
    answer: [1],
    explanation: "Amazon Kinesis Data Streams is a serverless streaming data service that captures, processes, and stores data streams at any scale. It can ingest gigabytes of data per second from many sources, such as vehicles, IoT devices, clickstreams, and application logs, and makes the data available to consumer applications within milliseconds.\n\nWhy the others are wrong:\n• AWS Glue is a serverless data integration (ETL) service for preparing and combining data. It is not the main service for ingesting real-time streams from many devices.\n• S3 Glacier Instant Retrieval is an archive storage class for rarely accessed data.\n• Amazon EMR runs big data frameworks such as Apache Spark and Hadoop. It can process streams, but it is not the service that ingests real-time streaming data.",
    service: "Amazon Kinesis Data Streams"
  },
  {
    id: 96,
    domain: "Security and Compliance",
    type: "single",
    question: "A financial company's regulations require encryption keys to be stored in dedicated, single-tenant hardware security modules (HSMs) that only the company controls. AWS must not be able to access the keys. Which AWS service meets this requirement?",
    options: [
      "AWS Key Management Service (AWS KMS) with AWS managed keys",
      "AWS Secrets Manager",
      "Amazon S3 server-side encryption with S3 managed keys (SSE-S3)",
      "AWS CloudHSM"
    ],
    answer: [3],
    explanation: "AWS CloudHSM provides dedicated, single-tenant hardware security modules in the AWS Cloud. The customer has exclusive control of the keys and the users who can use them; AWS manages the hardware but cannot access the key material. The HSMs are FIPS-validated, which helps meet strict regulatory requirements.\n\nWhy the others are wrong:\n• AWS KMS uses HSMs that are managed by AWS and shared across customers (multi-tenant). AWS managed keys are created and managed by AWS on your behalf.\n• Secrets Manager stores secrets such as passwords. It is not a dedicated HSM.\n• With SSE-S3, Amazon S3 manages the encryption keys, which goes against the requirement that only the company controls them.",
    service: "AWS CloudHSM"
  },
  {
    id: 97,
    domain: "Cloud Technology and Services",
    type: "multiple",
    question: "A company needs to connect its on-premises data center to its Amazon VPC so that on-premises servers can reach EC2 instances over private IP addresses. Which AWS services or features can provide this connection?",
    options: [
      "AWS Site-to-Site VPN",
      "Amazon CloudFront",
      "AWS Direct Connect",
      "Amazon API Gateway",
      "Amazon Route 53"
    ],
    answer: [0, 2],
    explanation: "AWS Site-to-Site VPN creates an encrypted IPsec connection between your network and your VPC over the internet. It can be set up quickly and costs little. AWS Direct Connect provides a dedicated private network connection from your premises to AWS that does not go over the public internet, giving more consistent network performance. Many companies use both, with VPN as a backup for Direct Connect.\n\nWhy the others are wrong:\n• Amazon CloudFront is a content delivery network for delivering content to users. It does not connect networks.\n• Amazon API Gateway creates and manages APIs. It does not provide network-level connectivity between a data center and a VPC.\n• Amazon Route 53 is a DNS service. It resolves names but does not create a network connection.",
    service: "AWS Site-to-Site VPN / AWS Direct Connect"
  },
  {
    id: 98,
    domain: "Cloud Concepts",
    type: "single",
    question: "A company designs its workload to recover automatically from failure, regularly tests its recovery procedures, and scales horizontally so that one failed resource does not affect the whole workload. Which pillar of the AWS Well-Architected Framework do these practices support?",
    options: [
      "Cost optimization",
      "Reliability",
      "Sustainability",
      "Performance efficiency"
    ],
    answer: [1],
    explanation: "The reliability pillar covers a workload's ability to perform its intended function correctly and consistently. Its design principles include automatically recovering from failure, testing recovery procedures, scaling horizontally to increase aggregate workload availability, stopping guessing capacity, and managing change through automation.\n\nWhy the others are wrong:\n• Cost optimization is about avoiding unnecessary costs.\n• Sustainability is about minimizing environmental impact.\n• Performance efficiency is about using computing resources efficiently, for example by using serverless architectures and experimenting more often.",
    service: "AWS Well-Architected Framework (reliability pillar)"
  },
  {
    id: 99,
    domain: "Cloud Technology and Services",
    type: "single",
    question: "A team of data scientists wants a fully managed service to build, train, and deploy their own custom machine learning models, with managed notebooks and hosted inference endpoints. Which AWS service should they use?",
    options: [
      "Amazon Comprehend",
      "Amazon Lex",
      "Amazon SageMaker AI",
      "Amazon Personalize"
    ],
    answer: [2],
    explanation: "Amazon SageMaker AI is a fully managed service for building, training, and deploying machine learning models at scale. It provides managed notebooks, training infrastructure, model tuning, and hosted endpoints for real-time or batch inference.\n\nWhy the others are wrong:\n• Amazon Comprehend is a pre-trained natural language processing service. It is used through an API rather than for building your own general-purpose models.\n• Amazon Lex is for building conversational interfaces (chatbots) with voice and text.\n• Amazon Personalize creates personalized recommendations for a specific use case. It is not a general platform for custom model development.",
    service: "Amazon SageMaker AI"
  },
  {
    id: 100,
    domain: "Billing, Pricing, and Support",
    type: "single",
    question: "A company with little cloud experience wants outside help to plan and carry out a large migration to AWS. It would like to work with a consulting firm that AWS has validated for migration expertise. Where should the company look?",
    options: [
      "The AWS Partner Network (APN) and its partner listings",
      "AWS Trusted Advisor",
      "The AWS Health Dashboard",
      "AWS Budgets"
    ],
    answer: [0],
    explanation: "The AWS Partner Network (APN) is a global community of consulting and technology partners that build solutions and services for AWS customers. Partners can earn AWS validations such as Competencies (for example, the Migration Competency), and customers can find them through AWS Partner listings and AWS Marketplace.\n\nWhy the others are wrong:\n• Trusted Advisor gives automated best-practice recommendations about your account. It does not connect you with consulting firms.\n• The AWS Health Dashboard shows service events that may affect your resources.\n• AWS Budgets lets you set cost and usage budgets and alerts.",
    service: "AWS Partner Network (APN)"
  }
];

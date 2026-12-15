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
  }
];

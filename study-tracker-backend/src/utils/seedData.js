export const SEED_WEEKS = [
  { num: 1, dates: 'May 20–24', label: 'Heap, Tries + Ticket Manager', startDate: '2026-05-20', endDate: '2026-05-24', groups: [
    { label: 'DSA', tasks: [{ text: 'Heap — videos (max 6 hrs total)' }, { text: 'Tries — videos (max 6 hrs total)' }] },
    { label: 'Project', tasks: [{ text: 'Ticket management system — learn & plan' }, { text: 'Next.js basics for ticket manager' }] },
    { label: 'Backend', tasks: [{ text: 'Spring Boot — start full course (Telusko)' }, { text: 'Git & GitHub basics' }, { text: 'Docker intro' }] }
  ]},
  { num: 2, dates: 'May 25–31', label: 'Trees + DBMS + Ticket Manager', startDate: '2026-05-25', endDate: '2026-05-31', groups: [
    { label: 'DSA', tasks: [{ text: 'Trees — full topic' }] },
    { label: 'Subject', tasks: [{ text: 'DBMS & SQL' }] },
    { label: 'Project', tasks: [{ text: 'Ticket management system — build & complete' }] },
    { label: 'Backend', tasks: [{ text: 'Spring Boot — continue' }, { text: 'CRUD API for Users' }] }
  ]},
  { num: 3, dates: 'Jun 1–7', label: 'DP + OS + CN + Gymbro', startDate: '2026-06-01', endDate: '2026-06-07', groups: [
    { label: 'DSA', tasks: [{ text: 'Dynamic Programming (DP)' }] },
    { label: 'Subjects', tasks: [{ text: 'Operating Systems (OS)' }, { text: 'Computer Networks (CN)' }] },
    { label: 'Project', tasks: [{ text: 'Gymbro project — learn & plan' }] },
    { label: 'Backend', tasks: [{ text: 'Spring Boot — Auth API' }, { text: 'Pagination & Search API' }] },
    { label: 'Important', tasks: [{ text: 'College step classes begin Jun 1' }] }
  ]},
  { num: 4, dates: 'Jun 8–14', label: 'BS + Linked List + SEPM', startDate: '2026-06-08', endDate: '2026-06-14', groups: [
    { label: 'DSA', tasks: [{ text: 'Binary Search (BS)' }, { text: 'Linked List' }] },
    { label: 'Subject', tasks: [{ text: 'SEPM' }] },
    { label: 'Project', tasks: [{ text: 'Gymbro project — build' }, { text: 'Fintech project — start' }] },
    { label: 'Backend', tasks: [{ text: 'File Upload API' }, { text: 'Multi-role User System' }] }
  ]},
  { num: 5, dates: 'Jun 15–21', label: 'Stack + Queue + OOP + AWS', startDate: '2026-06-15', endDate: '2026-06-21', groups: [
    { label: 'DSA', tasks: [{ text: 'Stack and Queue' }] },
    { label: 'Subject', tasks: [{ text: 'OOP (OOPS)' }] },
    { label: 'Cloud', tasks: [{ text: 'AWS basics' }] },
    { label: 'Project', tasks: [{ text: 'Fintech project — continue & complete' }] },
    { label: 'Backend', tasks: [{ text: 'URL Shortener' }, { text: 'Rate Limiter API' }] }
  ]},
  { num: 6, dates: 'Jun 22–28', label: 'Greedy + Two Pointer + LLD + GradConnect', startDate: '2026-06-22', endDate: '2026-06-28', groups: [
    { label: 'DSA', tasks: [{ text: 'Greedy algorithms' }, { text: 'Two pointer & sliding window' }] },
    { label: 'Subject', tasks: [{ text: 'LLD — Low Level Design' }] },
    { label: 'Project', tasks: [{ text: 'GradConnect project — learn & plan' }, { text: 'MERN basics' }] },
    { label: 'Backend', tasks: [{ text: 'OAuth2 Login' }] }
  ]},
  { num: 7, dates: 'Jun 29–Jul 5', label: 'Arrays + Hashing + Strings + LLD + MERN', startDate: '2026-06-29', endDate: '2026-07-05', groups: [
    { label: 'DSA', tasks: [{ text: 'Arrays & Hashing' }, { text: 'Strings' }] },
    { label: 'Subject', tasks: [{ text: 'LLD — continue & practice' }] },
    { label: 'Project', tasks: [{ text: 'GradConnect project — build' }, { text: 'MERN — deepen' }] },
    { label: 'Backend', tasks: [{ text: 'Spring Boot — review all 8 test APIs' }] }
  ]},
  { num: 8, dates: 'Jul 6–12', label: 'Graphs + HLD + Maven', startDate: '2026-07-06', endDate: '2026-07-12', groups: [
    { label: 'DSA', tasks: [{ text: 'Graphs — full topic' }] },
    { label: 'Subject', tasks: [{ text: 'HLD basics — concepts only, no deep dive' }] },
    { label: 'Backend', tasks: [{ text: 'Maven & Gradle full course (Telusko)' }] }
  ]},
  { num: 9, dates: 'Jul 13–19', label: 'Revision + Behavioural Prep', startDate: '2026-07-13', endDate: '2026-07-19', groups: [
    { label: 'Revision', tasks: [
      { text: 'Behavioural questions — bank & practice' },
      { text: 'Revise all DSA topics' },
      { text: 'Revise CS subjects (OS, CN, DBMS, SEPM, OOP)' },
      { text: 'Revise projects — Ticket, Gymbro, Fintech, GradConnect' },
      { text: 'Revise System Design (LLD + HLD basics)' }
    ]},
    { label: 'Important', tasks: [{ text: 'Birthday — Jul 15' }, { text: 'College reopens Jul 20 — Year 4 begins' }] }
  ]}
]

export const SEED_RESOURCES = [
  { title: 'Spring Boot full course', subtitle: 'Telusko — playlist', url: 'https://www.youtube.com/playlist?list=PLUcsbZa0qzu0gVRFlVfscqjD84TqMssOt', icon: 'youtube', color: 'red' },
  { title: 'Maven & Gradle', subtitle: 'Telusko — full course', url: 'https://www.youtube.com/watch?v=q6z_UCBM5Ek', icon: 'youtube', color: 'amber' }
]

export const SEED_BACKEND_TOPICS = [
  { section: 'Spring Boot Basics', topic: 'Inversion of Control (IoC) & Dependency Injection' },
  { section: 'Spring Boot Basics', topic: 'Spring Beans & ApplicationContext' },
  { section: 'Spring Boot Basics', topic: 'Bean Scopes (Singleton, Prototype, Request)' },
  { section: 'Spring Boot Basics', topic: 'Annotations: @Component, @Service, @Repository, @Controller' },
  { section: 'Spring Boot Basics', topic: '@Autowired & Constructor Injection' },
  { section: 'Spring Boot Basics', topic: 'application.properties / application.yml configuration' },
  { section: 'Spring Boot Basics', topic: 'Profiles (@Profile, dev/prod)' },
  { section: 'Spring Boot Basics', topic: 'Auto-configuration & @SpringBootApplication' },
  { section: 'Spring Web', topic: '@RestController, @RequestMapping, HTTP verbs' },
  { section: 'Spring Web', topic: '@PathVariable, @RequestParam, @RequestBody' },
  { section: 'Spring Web', topic: 'ResponseEntity & HTTP status codes' },
  { section: 'Spring Web', topic: 'Exception handling (@ControllerAdvice, @ExceptionHandler)' },
  { section: 'Spring Web', topic: 'Validation (@Valid, @NotNull, @Size, custom validators)' },
  { section: 'Spring Data JPA', topic: 'JPA entities, @Entity, @Table, @Id, @GeneratedValue' },
  { section: 'Spring Data JPA', topic: 'Relationships: @OneToMany, @ManyToOne, @ManyToMany' },
  { section: 'Spring Data JPA', topic: 'JpaRepository & CrudRepository' },
  { section: 'Spring Data JPA', topic: 'Custom queries with @Query (JPQL & native)' },
  { section: 'Spring Data JPA', topic: 'Pagination & sorting (Pageable, Sort)' },
  { section: 'Spring Security', topic: 'Spring Security basics & filter chain' },
  { section: 'Spring Security', topic: 'JWT authentication' },
  { section: 'Spring Security', topic: 'Role-based authorization (@PreAuthorize, hasRole)' },
  { section: 'Spring Security', topic: 'OAuth2 with Google/GitHub' },
  { section: 'Build & Deploy', topic: 'Maven basics (pom.xml, dependencies, lifecycle)' },
  { section: 'Build & Deploy', topic: 'Gradle basics (build.gradle, tasks)' },
  { section: 'Build & Deploy', topic: 'Dockerizing Spring Boot app' },
  { section: 'Testing', topic: 'JUnit 5 unit tests' },
  { section: 'Testing', topic: 'Mockito for mocking dependencies' },
  { section: 'Testing', topic: '@SpringBootTest & integration tests' }
].map((t, i) => ({ ...t, order: i }))

export const SEED_API_TESTS = [
  { name: 'Authentication API', desc: 'JWT login, register, refresh tokens' },
  { name: 'CRUD API for Users', desc: 'Full Create, Read, Update, Delete for User entity' },
  { name: 'Pagination & Search API', desc: 'Pageable, Sort, search filters via JPA Specifications' },
  { name: 'File Upload API', desc: 'Multipart file upload, validate & store' },
  { name: 'Multi-role User System', desc: 'Roles (USER, ADMIN), method-level @PreAuthorize' },
  { name: 'URL Shortener', desc: 'Generate short codes, redirect, track clicks' },
  { name: 'Rate Limiter API', desc: 'Bucket4j or custom rate limiter on endpoints' },
  { name: 'OAuth2 Login', desc: 'Google or GitHub OAuth integration' }
].map((a, i) => ({ ...a, order: i }))

export const SEED_WEEKS = [
  { num: 1, dates: 'May 20–24', label: 'Heap, Tries + Ticket Manager', startDate: '2026-05-20', endDate: '2026-05-24', groups: [
    { label: 'DSA', tasks: ['Heap — videos (max 6 hrs total)', 'Tries — videos (max 6 hrs total)'] },
    { label: 'Project', tasks: ['Ticket management system — learn & plan', 'Next.js basics for ticket manager'] },
    { label: 'Backend', tasks: ['Spring Boot — start full course (Telusko)', 'Git & GitHub basics', 'Docker intro'] }
  ]},
  { num: 2, dates: 'May 25–31', label: 'Trees + DBMS + Ticket Manager', startDate: '2026-05-25', endDate: '2026-05-31', groups: [
    { label: 'DSA', tasks: ['Trees — full topic'] },
    { label: 'Subject', tasks: ['DBMS & SQL'] },
    { label: 'Project', tasks: ['Ticket management system — build & complete'] },
    { label: 'Backend', tasks: ['Spring Boot — continue', 'CRUD API for Users'] }
  ]},
  { num: 3, dates: 'Jun 1–7', label: 'DP + OS + CN + Gymbro', startDate: '2026-06-01', endDate: '2026-06-07', groups: [
    { label: 'DSA', tasks: ['Dynamic Programming (DP)'] },
    { label: 'Subjects', tasks: ['Operating Systems (OS)', 'Computer Networks (CN)'] },
    { label: 'Project', tasks: ['Gymbro project — learn & plan'] },
    { label: 'Backend', tasks: ['Spring Boot — Auth API', 'Pagination & Search API'] },
    { label: 'Important', tasks: ['College step classes begin Jun 1'] }
  ]},
  { num: 4, dates: 'Jun 8–14', label: 'BS + Linked List + SEPM', startDate: '2026-06-08', endDate: '2026-06-14', groups: [
    { label: 'DSA', tasks: ['Binary Search (BS)', 'Linked List'] },
    { label: 'Subject', tasks: ['SEPM'] },
    { label: 'Project', tasks: ['Gymbro project — build', 'Fintech project — start'] },
    { label: 'Backend', tasks: ['File Upload API', 'Multi-role User System'] }
  ]},
  { num: 5, dates: 'Jun 15–21', label: 'Stack + Queue + OOP + AWS', startDate: '2026-06-15', endDate: '2026-06-21', groups: [
    { label: 'DSA', tasks: ['Stack and Queue'] },
    { label: 'Subject', tasks: ['OOP (OOPS)'] },
    { label: 'Cloud', tasks: ['AWS basics'] },
    { label: 'Project', tasks: ['Fintech project — continue & complete'] },
    { label: 'Backend', tasks: ['URL Shortener', 'Rate Limiter API'] }
  ]},
  { num: 6, dates: 'Jun 22–28', label: 'Greedy + Two Pointer + LLD + GradConnect', startDate: '2026-06-22', endDate: '2026-06-28', groups: [
    { label: 'DSA', tasks: ['Greedy algorithms', 'Two pointer & sliding window'] },
    { label: 'Subject', tasks: ['LLD — Low Level Design'] },
    { label: 'Project', tasks: ['GradConnect project — learn & plan', 'MERN basics'] },
    { label: 'Backend', tasks: ['OAuth2 Login'] }
  ]},
  { num: 7, dates: 'Jun 29–Jul 5', label: 'Arrays + Hashing + Strings + LLD + MERN', startDate: '2026-06-29', endDate: '2026-07-05', groups: [
    { label: 'DSA', tasks: ['Arrays & Hashing', 'Strings'] },
    { label: 'Subject', tasks: ['LLD — continue & practice'] },
    { label: 'Project', tasks: ['GradConnect project — build', 'MERN — deepen'] },
    { label: 'Backend', tasks: ['Spring Boot — review all 8 test APIs'] }
  ]},
  { num: 8, dates: 'Jul 6–12', label: 'Graphs + HLD + Maven', startDate: '2026-07-06', endDate: '2026-07-12', groups: [
    { label: 'DSA', tasks: ['Graphs — full topic'] },
    { label: 'Subject', tasks: ['HLD basics — concepts only, no deep dive'] },
    { label: 'Backend', tasks: ['Maven & Gradle full course (Telusko)'] }
  ]},
  { num: 9, dates: 'Jul 13–19', label: 'Revision + Behavioural Prep', startDate: '2026-07-13', endDate: '2026-07-19', groups: [
    { label: 'Revision', tasks: [
      'Behavioural questions — bank & practice',
      'Revise all DSA topics',
      'Revise CS subjects (OS, CN, DBMS, SEPM, OOP)',
      'Revise projects — Ticket, Gymbro, Fintech, GradConnect',
      'Revise System Design (LLD + HLD basics)'
    ]},
    { label: 'Important', tasks: ['Birthday — Jul 15', 'College reopens Jul 20 — Year 4 begins'] }
  ]}
]

export const SEED_RESOURCES = [
  { id: 'r1', title: 'Spring Boot full course', subtitle: 'Telusko — playlist', url: 'https://www.youtube.com/playlist?list=PLUcsbZa0qzu0gVRFlVfscqjD84TqMssOt', icon: 'youtube', color: 'red' },
  { id: 'r2', title: 'Maven & Gradle', subtitle: 'Telusko — full course', url: 'https://www.youtube.com/watch?v=q6z_UCBM5Ek', icon: 'youtube', color: 'amber' }
]

export const SEED_BACKEND_TOPICS = [
  { id: 'sb1', section: 'Spring Boot Basics', topic: 'Inversion of Control (IoC) & Dependency Injection', done: false, note: '' },
  { id: 'sb2', section: 'Spring Boot Basics', topic: 'Spring Beans & ApplicationContext', done: false, note: '' },
  { id: 'sb3', section: 'Spring Boot Basics', topic: 'Bean Scopes (Singleton, Prototype, Request)', done: false, note: '' },
  { id: 'sb4', section: 'Spring Boot Basics', topic: 'Annotations: @Component, @Service, @Repository, @Controller', done: false, note: '' },
  { id: 'sb5', section: 'Spring Boot Basics', topic: '@Autowired & Constructor Injection', done: false, note: '' },
  { id: 'sb6', section: 'Spring Boot Basics', topic: 'application.properties / application.yml configuration', done: false, note: '' },
  { id: 'sb7', section: 'Spring Boot Basics', topic: 'Profiles (@Profile, dev/prod)', done: false, note: '' },
  { id: 'sb8', section: 'Spring Boot Basics', topic: 'Auto-configuration & @SpringBootApplication', done: false, note: '' },
  { id: 'sb9', section: 'Spring Web', topic: '@RestController, @RequestMapping, HTTP verbs', done: false, note: '' },
  { id: 'sb10', section: 'Spring Web', topic: '@PathVariable, @RequestParam, @RequestBody', done: false, note: '' },
  { id: 'sb11', section: 'Spring Web', topic: 'ResponseEntity & HTTP status codes', done: false, note: '' },
  { id: 'sb12', section: 'Spring Web', topic: 'Exception handling (@ControllerAdvice, @ExceptionHandler)', done: false, note: '' },
  { id: 'sb13', section: 'Spring Web', topic: 'Validation (@Valid, @NotNull, @Size, custom validators)', done: false, note: '' },
  { id: 'sb14', section: 'Spring Data JPA', topic: 'JPA entities, @Entity, @Table, @Id, @GeneratedValue', done: false, note: '' },
  { id: 'sb15', section: 'Spring Data JPA', topic: 'Relationships: @OneToMany, @ManyToOne, @ManyToMany', done: false, note: '' },
  { id: 'sb16', section: 'Spring Data JPA', topic: 'JpaRepository & CrudRepository', done: false, note: '' },
  { id: 'sb17', section: 'Spring Data JPA', topic: 'Custom queries with @Query (JPQL & native)', done: false, note: '' },
  { id: 'sb18', section: 'Spring Data JPA', topic: 'Pagination & sorting (Pageable, Sort)', done: false, note: '' },
  { id: 'sb19', section: 'Spring Security', topic: 'Spring Security basics & filter chain', done: false, note: '' },
  { id: 'sb20', section: 'Spring Security', topic: 'JWT authentication', done: false, note: '' },
  { id: 'sb21', section: 'Spring Security', topic: 'Role-based authorization (@PreAuthorize, hasRole)', done: false, note: '' },
  { id: 'sb22', section: 'Spring Security', topic: 'OAuth2 with Google/GitHub', done: false, note: '' },
  { id: 'sb23', section: 'Build & Deploy', topic: 'Maven basics (pom.xml, dependencies, lifecycle)', done: false, note: '' },
  { id: 'sb24', section: 'Build & Deploy', topic: 'Gradle basics (build.gradle, tasks)', done: false, note: '' },
  { id: 'sb25', section: 'Build & Deploy', topic: 'Dockerizing Spring Boot app', done: false, note: '' },
  { id: 'sb26', section: 'Testing', topic: 'JUnit 5 unit tests', done: false, note: '' },
  { id: 'sb27', section: 'Testing', topic: 'Mockito for mocking dependencies', done: false, note: '' },
  { id: 'sb28', section: 'Testing', topic: '@SpringBootTest & integration tests', done: false, note: '' }
]

export const SEED_API_TESTS = [
  { id: 'a1', name: 'Authentication API', desc: 'JWT login, register, refresh tokens', done: false, note: '' },
  { id: 'a2', name: 'CRUD API for Users', desc: 'Full Create, Read, Update, Delete for User entity', done: false, note: '' },
  { id: 'a3', name: 'Pagination & Search API', desc: 'Pageable, Sort, search filters via JPA Specifications', done: false, note: '' },
  { id: 'a4', name: 'File Upload API', desc: 'Multipart file upload, validate & store', done: false, note: '' },
  { id: 'a5', name: 'Multi-role User System', desc: 'Roles (USER, ADMIN), method-level @PreAuthorize', done: false, note: '' },
  { id: 'a6', name: 'URL Shortener', desc: 'Generate short codes, redirect, track clicks', done: false, note: '' },
  { id: 'a7', name: 'Rate Limiter API', desc: 'Bucket4j or custom rate limiter on endpoints', done: false, note: '' },
  { id: 'a8', name: 'OAuth2 Login', desc: 'Google or GitHub OAuth integration', done: false, note: '' }
]

// Public GitHub search: author:anuraggdubey is:pr is:merged -user:anuraggdubey
export type MergedPullRequest = {
  title: string;
  url: string;
  mergedAt: string;
};

export type FeaturedProject = {
  id: string;
  name: string;
  prs: MergedPullRequest[];
};

export const featuredProjects: FeaturedProject[] = [
  {
    id: "jitsi",
    name: "Jitsi Meet",
    prs: [
      {
        title: "fix(invite): resolve the dial-in page against the meeting URL",
        url: "https://github.com/jitsi/jitsi-meet/pull/18898",
        mergedAt: "2026-12-24T00:05:38Z",
      },
      {
        title: "fix(calendar-sync): localize date headings on mobile",
        url: "https://github.com/jitsi/jitsi-meet/pull/18897",
        mergedAt: "2026-12-24T00:05:09Z",
      },
      {
        title: "fix(chat): highlight search matches at their original text offsets",
        url: "https://github.com/jitsi/jitsi-meet/pull/18896",
        mergedAt: "2026-12-24T00:04:23Z",
      },
      {
        title: "fix(follow-me): cancel obsolete pending pin commands",
        url: "https://github.com/jitsi/jitsi-meet/pull/18860",
        mergedAt: "2026-12-24T00:04:09Z",
      },
      {
        title: "fix(chat): count unread messages while other tabs are open",
        url: "https://github.com/jitsi/jitsi-meet/pull/18845",
        mergedAt: "2026-12-18T23:29:15Z",
      },
      {
        title: "fix(e2ee): disable E2EE at the participant threshold",
        url: "https://github.com/jitsi/jitsi-meet/pull/18859",
        mergedAt: "2026-12-18T23:27:56Z",
      },
      {
        title: "fix(screen-share): allow stopping a share under moderation",
        url: "https://github.com/jitsi/jitsi-meet/pull/18861",
        mergedAt: "2026-12-18T23:26:59Z",
      },
      {
        title: "fix(participants): keep raised-hand queue entries unique",
        url: "https://github.com/jitsi/jitsi-meet/pull/18844",
        mergedAt: "2026-12-18T01:00:26Z",
      }
    ],
  },
  {
    id: "hydra-db",
    name: "HydraDB",
    prs: [
      {
        title: "Break search score ties by ID before applying k",
        url: "https://github.com/hydra-db/selfgraph/pull/2342",
        mergedAt: "2026-12-31T18:25:20Z",
      },
      {
        title: "Preserve decision timestamps during relation type renames",
        url: "https://github.com/hydra-db/selfgraph/pull/2328",
        mergedAt: "2026-12-31T18:20:51Z",
      },
      {
        title: "Preserve null attribute defaults when importing exported facts",
        url: "https://github.com/hydra-db/selfgraph/pull/2248",
        mergedAt: "2026-12-30T02:10:32Z",
      },
      {
        title: "Respect historical visibility in retrieve with explicit entity IDs",
        url: "https://github.com/hydra-db/selfgraph/pull/2241",
        mergedAt: "2026-12-29T23:11:51Z",
      },
      {
        title: "Respect max_count when a replacement overlaps a scheduled relation end",
        url: "https://github.com/hydra-db/selfgraph/pull/2084",
        mergedAt: "2026-12-28T22:47:10Z",
      },
      {
        title: "Preserve decision status history when retyping entities or renaming types",
        url: "https://github.com/hydra-db/selfgraph/pull/2069",
        mergedAt: "2026-12-25T17:24:17Z",
      },
      {
        title: "Retire source-backed facts before scheduled replacements",
        url: "https://github.com/hydra-db/selfgraph/pull/1964",
        mergedAt: "2026-12-25T16:24:57Z",
      },
      {
        title: "Preserve earlier retirements in historical relation lists after reassertion",
        url: "https://github.com/hydra-db/selfgraph/pull/1909",
        mergedAt: "2026-12-25T15:08:15Z",
      },
      {
        title: "Fix preference corrections with custom opposite IDs",
        url: "https://github.com/hydra-db/selfgraph/pull/1965",
        mergedAt: "2026-12-25T13:04:56Z",
      },
      {
        title: "Fix historical source counts in relations.list with known_at",
        url: "https://github.com/hydra-db/selfgraph/pull/1894",
        mergedAt: "2026-12-25T01:32:01Z",
      },
      {
        title: "Fix backdated decision visibility in as_of reads",
        url: "https://github.com/hydra-db/selfgraph/pull/1746",
        mergedAt: "2026-12-17T07:27:51Z",
      },
      {
        title: "Mark unsourced facts in retrieval context",
        url: "https://github.com/hydra-db/selfgraph/pull/1705",
        mergedAt: "2026-12-15T22:06:37Z",
      }
    ],
  },
  {
    id: "kubernetes-sigs",
    name: "Headlamp / Kubernetes",
    prs: [
      {
        title: "backend: multiplexer: Reject dot segments in client watch paths",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/9433",
        mergedAt: "2026-12-30T13:59:11Z",
      },
      {
        title: "backend: multiplexer: Limit client WebSocket message size",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/9125",
        mergedAt: "2026-12-30T13:58:30Z",
      },
      {
        title: "backend: serviceproxy: Restrict redirects to service origin",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/9484",
        mergedAt: "2026-12-30T13:49:43Z",
      },
      {
        title: "backend: portforward: Retry transient Pod status failures",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/9677",
        mergedAt: "2026-12-30T13:45:55Z",
      },
      {
        title: "frontend: Terminal: Handle missing Pod containers",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/9057",
        mergedAt: "2026-12-05T15:21:28Z",
      },
      {
        title: "frontend: node: Keep node stats on the node that is open",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/8942",
        mergedAt: "2026-12-05T15:20:08Z",
      },
      {
        title: "frontend: PodDebugTerminal: Cancel the pod watch after each poll",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/8957",
        mergedAt: "2026-12-05T15:17:29Z",
      },
      {
        title: "backend: Remove the static files temp copy on shutdown",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/8914",
        mergedAt: "2026-11-30T00:44:21Z",
      },
      {
        title: "backend: drain: Refuse unmanaged pods like kubectl drain",
        url: "https://github.com/kubernetes-sigs/headlamp/pull/8864",
        mergedAt: "2026-11-29T18:12:00Z",
      }
    ],
  },
  {
    id: "assemblyai",
    name: "AssemblyAI",
    prs: [
      {
        title: "fix: guard invalid 2xx responses and transcript records (Fixes #239)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/248",
        mergedAt: "2026-12-29T01:36:19Z",
      },
      {
        title: "Reject language_confidence_threshold without language_detection",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/410",
        mergedAt: "2026-12-26T01:16:19Z",
      },
      {
        title: "get_transcript: report a redacted audio file that doesn't exist as unavailable, not pending (Fixes #169)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/171",
        mergedAt: "2026-12-25T05:33:15Z",
      },
      {
        title: "Render API error in get_transcript text output for completed transcripts (Fixes #295)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/297",
        mergedAt: "2026-12-25T03:25:46Z",
      },
      {
        title: "Include Retry-After wait in understand_transcript 429 errors (Fixes #294)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/296",
        mergedAt: "2026-12-25T03:25:42Z",
      },
      {
        title: "Support all 25 speech languages in create_speech (Fixes #280)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/283",
        mergedAt: "2026-12-24T22:20:42Z",
      },
      {
        title: "Send progress while LLM Gateway calls run ",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/219",
        mergedAt: "2026-12-24T21:46:56Z",
      },
      {
        title: "List create_speech on the homepage when TTS is enabled (Fixes #189)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/191",
        mergedAt: "2026-12-24T21:46:53Z",
      },
      {
        title: "Preserve recognition confidence in get_transcript (Fixes #281)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/282",
        mergedAt: "2026-12-24T21:46:49Z",
      },
      {
        title: "summarize_transcript: report LLM Gateway rate limits and pass on Retry-After (Fixes #134)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/135",
        mergedAt: "2026-12-24T21:46:41Z",
      },
      {
        title: "OAuth exchange: share one exchange across concurrent requests with the same token (Fixes #133)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/136",
        mergedAt: "2026-12-24T21:46:36Z",
      },
      {
        title: "Warn that a write which failed before any response may still have gone through (Fixes #157)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/158",
        mergedAt: "2026-12-24T21:46:28Z",
      },
      {
        title: "fix: deny all non-TTS products in create_speech token (Fixes #240)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/247",
        mergedAt: "2026-12-24T21:46:24Z",
      },
      {
        title: "Accept an API key with extra whitespace after Bearer (Fixes #170)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/172",
        mergedAt: "2026-12-02T07:18:47Z",
      },
      {
        title: "Refuse the upload link in submit_transcript's webhook_url (Fixes #215)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/218",
        mergedAt: "2026-12-02T07:14:55Z",
      },
      {
        title: "Report style \"custom\" when custom_prompt replaces the summary style (Fixes #217)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/220",
        mergedAt: "2026-12-01T23:05:03Z",
      },
      {
        title: "Ignore a leading UTF-8 BOM in the JSON body check (Fixes #188)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/190",
        mergedAt: "2026-12-01T23:03:36Z",
      },
      {
        title: "create_speech inline: say an already-billed speech was cut off instead of \"terminated\" (Fixes #150)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/153",
        mergedAt: "2026-12-01T22:59:25Z",
      },
      {
        title: "Tell the caller an accepted write may have gone through when its response body drops (Fixes #149)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/151",
        mergedAt: "2026-12-01T22:59:18Z",
      },
      {
        title: "OAuth discovery: serve the path-aware metadata URL and drop the error code when no credentials are sent (Fixes #117)",
        url: "https://github.com/AssemblyAI/assemblyai-mcp/pull/119",
        mergedAt: "2026-11-26T21:28:25Z",
      }
    ],
  },
  {
    id: "nearbuilders",
    name: "NEAR Builders",
    prs: [
      {
        title: "fix(api): guard tenant status transitions",
        url: "https://github.com/NEARBuilders/citynode.app/pull/599",
        mergedAt: "2026-11-27T11:55:15Z",
      },
      {
        title: "fix(registry): isolate per-app and per-network failures in app listing",
        url: "https://github.com/NEARBuilders/citynode.app/pull/571",
        mergedAt: "2026-11-27T11:50:48Z",
      },
      {
        title: "fix(api): make event reports read-only for suspended or deleted communities",
        url: "https://github.com/NEARBuilders/citynode.app/pull/650",
        mergedAt: "2026-11-27T11:50:41Z",
      },
      {
        title: "fix(proposals): escape LIKE wildcards and collapse per-row submission-count queries",
        url: "https://github.com/NEARBuilders/citynode.app/pull/575",
        mergedAt: "2026-11-27T04:25:31Z",
      },
      {
        title: "fix(storage): validate bundle base64, check size before decoding, write entry files last",
        url: "https://github.com/NEARBuilders/citynode.app/pull/570",
        mergedAt: "2026-11-27T04:25:20Z",
      },
      {
        title: "fix(api): reserve platform hostname labels and apply the length limit per label",
        url: "https://github.com/NEARBuilders/citynode.app/pull/598",
        mergedAt: "2026-11-27T04:17:46Z",
      },
      {
        title: "fix: refuse owning-org and partner-org members as testers whatever their active org is",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/336",
        mergedAt: "2026-11-24T08:47:38Z",
      },
      {
        title: "fix: cache getRoundGithubIssues and surface truncation/lookup failure (#302)",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/314",
        mergedAt: "2026-11-19T09:54:15Z",
      },
      {
        title: "fix: stop authors editing feedback once the owner has resolved, dismissed or starred it (#292)",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/293",
        mergedAt: "2026-11-19T09:50:21Z",
      },
      {
        title: "fix: only accept http(s) links in URL fields (#303)",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/305",
        mergedAt: "2026-11-19T09:42:15Z",
      },
      {
        title: "fix: retract published feedback events when a round turns private (#304)",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/315",
        mergedAt: "2026-11-19T09:39:10Z",
      },
      {
        title: "fix(ui): block closing a round when credit candidates fail to load (#253)",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/254",
        mergedAt: "2026-11-09T22:32:44Z",
      },
      {
        title: "fix(api): protect private round GitHub issue lookups",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/234",
        mergedAt: "2026-11-08T08:35:00Z",
      },
      {
        title: "fix(projects): hide private metadata from public responses",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/236",
        mergedAt: "2026-11-07T10:32:10Z",
      },
      {
        title: "Fix personal organization in project picker",
        url: "https://github.com/NEARBuilders/nearbuilders.org/pull/349",
        mergedAt: "2026-11-05T19:34:45Z",
      },
      {
        title: "fix(api): make payment webhooks idempotent",
        url: "https://github.com/NEARBuilders/nearmerch.com/pull/263",
        mergedAt: "2026-11-02T20:01:30Z",
      },
      {
        title: "fix: handle organization deletion and owner transfer",
        url: "https://github.com/NEARBuilders/nearbuilders.org/pull/345",
        mergedAt: "2026-10-31T19:14:01Z",
      },
      {
        title: "fix(api): bound leaderboard history rebuilds",
        url: "https://github.com/NEARBuilders/activity.nearbuilders.org/pull/96",
        mergedAt: "2026-10-31T15:04:51Z",
      },
      {
        title: "Fix/atomic round lifecycle 208",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/216",
        mergedAt: "2026-10-29T00:46:38Z",
      },
      {
        title: "fix(api): enforce private feedback visibility",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/205",
        mergedAt: "2026-10-25T15:35:55Z",
      },
      {
        title: "fix(ui): hide feedback editing after round expiry",
        url: "https://github.com/NEARBuilders/feedback.nearbuilders.org/pull/202",
        mergedAt: "2026-10-23T14:19:42Z",
      },
      {
        title: "Fix/issue 72 GitHub quarantine replay",
        url: "https://github.com/NEARBuilders/activity.nearbuilders.org/pull/75",
        mergedAt: "2026-10-21T21:16:14Z",
      },
      {
        title: "fix(api): apply daily ingestion limits to approved sources",
        url: "https://github.com/NEARBuilders/activity.nearbuilders.org/pull/74",
        mergedAt: "2026-10-21T15:08:13Z",
      },
      {
        title: "feat(ui): improve orders table — product links & copyable order IDs (#228)",
        url: "https://github.com/NEARBuilders/nearmerch.com/pull/232",
        mergedAt: "2026-10-14T18:25:36Z",
      },
      {
        title: "fix: use shared cart item key helper in cart surfaces Fixes #220",
        url: "https://github.com/NEARBuilders/nearmerch.com/pull/221",
        mergedAt: "2026-10-12T18:34:13Z",
      },
      {
        title: "fix: propagate and sanitize provider quote errors on checkout (#96)",
        url: "https://github.com/NEARBuilders/nearmerch.com/pull/206",
        mergedAt: "2026-09-10T18:51:33Z",
      },
      {
        title: "Remove Printful-restricted countries from checkout dropdown (#102)",
        url: "https://github.com/NEARBuilders/nearmerch.com/pull/179",
        mergedAt: "2026-08-13T15:20:22Z",
      }
    ],
  },
  {
    id: "uber-causalml",
    name: "Uber CausalML",
    prs: [
      {
        title: "#1595: Preserve uplift feature ordering in synthetic data",
        url: "https://github.com/uber/causalml/pull/1596",
        mergedAt: "2027-01-02T20:19:26Z",
      },
      {
        title: "#1364: Preserve DR-learner ATE confidence intervals when training rows are reordered",
        url: "https://github.com/uber/causalml/pull/1366",
        mergedAt: "2026-12-29T21:02:46Z",
      },
      {
        title: "#1355: Keep tied scores together in TMLE gain and Qini curves",
        url: "https://github.com/uber/causalml/pull/1356",
        mergedAt: "2026-12-29T15:57:25Z",
      },
      {
        title: "Keep sample weights in R-learner bootstrap confidence intervals",
        url: "https://github.com/uber/causalml/pull/1184",
        mergedAt: "2026-12-25T03:55:52Z",
      },
      {
        title: "Use the current rows for X-learner propensity scores in estimate_ate",
        url: "https://github.com/uber/causalml/pull/1183",
        mergedAt: "2026-12-25T03:55:45Z",
      },
      {
        title: "Reset X-learner propensities when fit() is given p",
        url: "https://github.com/uber/causalml/pull/1129",
        mergedAt: "2026-12-23T07:04:16Z",
      },
      {
        title: "Keep pandas column names and dtypes when the S-learner adds the treatment column",
        url: "https://github.com/uber/causalml/pull/1125",
        mergedAt: "2026-12-23T07:01:37Z",
      }
    ],
  },
];

export const projects = [...featuredProjects].sort((a, b) => b.prs.length - a.prs.length);

export const totalMerged = projects.reduce((total, project) => total + project.prs.length, 0);

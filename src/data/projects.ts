export interface Project {
  name: string;
  repo: string;
  /** Key in the i18n dictionaries (src/utils/i18n.ts, public/lang-toggle.js) */
  descKey: string;
  description: string;
  stack: string[];
  /** Optional blog post that writes the project up */
  post?: string;
}

export const PROJECTS: Project[] = [
  {
    name: "KubeLearn",
    repo: "https://github.com/joesabbagh1/kubelearn",
    descKey: "projKubelearn",
    description:
      "An interactive explainer that plays out what a Kubernetes cluster does, event by event, from packet to pod.",
    stack: ["TypeScript", "Kubernetes"],
  },
  {
    name: "k8s-soar",
    repo: "https://github.com/joesabbagh1/k8s-soar",
    descKey: "projK8sSoar",
    description:
      "Runtime detection, automatic containment and AI-assisted triage for Kubernetes, built on Falco, Tetragon, Kyverno, Cilium and Argo.",
    stack: ["Python", "Falco", "Argo"],
    post: "/posts/k8s-soar-v2/",
  },
  {
    name: "docker-clone",
    repo: "https://github.com/joesabbagh1/docker-clone",
    descKey: "projDockerClone",
    description:
      "A small Linux container runtime built from namespaces, cgroups and pivot_root, first in shell, then in Go.",
    stack: ["Shell", "Go", "Linux"],
  },
  {
    name: "homelab",
    repo: "https://github.com/joesabbagh1/homelab",
    descKey: "projHomelab",
    description:
      "My bare-metal Kubernetes cluster on Talos Linux, managed with Flux and Ansible. It runs Cilium, KubeVirt, monitoring and my self-hosted apps.",
    stack: ["Kubernetes", "Flux", "Ansible"],
    post: "/posts/homelab-setup/",
  },
  {
    name: "InfraLingo",
    repo: "https://github.com/joesabbagh1/infralingo",
    descKey: "projInfralingo",
    description:
      "A phone app for learning infrastructure in short daily lessons. About 1,000 questions on Linux, networking, Kubernetes, CI/CD, cloud and security, with spaced repetition.",
    stack: ["Kotlin", "Swift"],
  },
  {
    name: "Pulse Canvas",
    repo: "https://github.com/joesabbagh1/pulse-canvas",
    descKey: "projPulseCanvas",
    description:
      "Make music by drawing. Pulses travel along links between blocks, and a link's length is its timing, so moving a block changes the rhythm. An MCP server lets an AI play the canvas.",
    stack: ["TypeScript", "React", "Tone.js"],
  },
  {
    name: "obsidian-vault-rag",
    repo: "https://github.com/joesabbagh1/obsidian-vault-rag",
    descKey: "projVaultRag",
    description:
      "An Obsidian plugin that answers questions about your notes and cites the notes it used. Everything runs locally: Ollama for the model, Weaviate for hybrid search.",
    stack: ["TypeScript", "Ollama", "Weaviate"],
  },
  {
    name: "jobbing",
    repo: "https://github.com/joesabbagh1/jobbing",
    descKey: "projJobbing",
    description:
      "A personal job-application platform. It collects and ranks postings, and Claude Code tailors the CV and cover letter for each one.",
    stack: ["TypeScript", "SQLite", "Claude Code"],
  },
];

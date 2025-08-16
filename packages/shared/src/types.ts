export type ArtifactType = 'interviews'|'problem'|'prd'|'events'|'launch'|'case_study';
export interface Artifact {
  id: string;
  projectId: string;
  type: ArtifactType;
  contentMd: string;
  links: string[];
  status: 'draft'|'submitted'|'passed'|'revise';
  createdAt: string;
}


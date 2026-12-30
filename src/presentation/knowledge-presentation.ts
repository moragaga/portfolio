import Activity from '@lucide/astro/icons/activity';
import Boxes from '@lucide/astro/icons/boxes';
import BrainCircuit from '@lucide/astro/icons/brain-circuit';
import ClipboardCheck from '@lucide/astro/icons/clipboard-check';
import Cloud from '@lucide/astro/icons/cloud';
import CodeXml from '@lucide/astro/icons/code-xml';
import Container from '@lucide/astro/icons/container';
import Cpu from '@lucide/astro/icons/cpu';
import Database from '@lucide/astro/icons/database';
import DatabaseZap from '@lucide/astro/icons/database-zap';
import FileBraces from '@lucide/astro/icons/file-braces';
import FlaskConical from '@lucide/astro/icons/flask-conical';
import GitBranch from '@lucide/astro/icons/git-branch';
import HardDrive from '@lucide/astro/icons/hard-drive';
import Infinity from '@lucide/astro/icons/infinity';
import Layers from '@lucide/astro/icons/layers';
import LayoutTemplate from '@lucide/astro/icons/layout-template';
import Library from '@lucide/astro/icons/library';
import MessagesSquare from '@lucide/astro/icons/messages-square';
import Network from '@lucide/astro/icons/network';
import Router from '@lucide/astro/icons/router';
import Server from '@lucide/astro/icons/server';
import ShieldCheck from '@lucide/astro/icons/shield-check';
import Users from '@lucide/astro/icons/users';
import Workflow from '@lucide/astro/icons/workflow';
import Wrench from '@lucide/astro/icons/wrench';
import type { Capability } from '../contracts/capability/capability.ts';
import type { Technology } from '../contracts/technology/technology.ts';

export interface KnowledgePresentation {
  label: string;
  Icon: typeof Boxes;
}

export const capabilityDomains = {
  architecture: { label: 'Arquitectura', Icon: Boxes },
  languages: { label: 'Lenguajes', Icon: CodeXml },
  backend: { label: 'Backend', Icon: Server },
  frontend: { label: 'Frontend', Icon: LayoutTemplate },
  persistence: { label: 'Persistencia', Icon: Database },
  'data-engineering': { label: 'Ingeniería de datos', Icon: Workflow },
  integration: { label: 'Integración', Icon: Network },
  devops: { label: 'DevOps', Icon: Infinity },
  quality: { label: 'Calidad', Icon: ClipboardCheck },
  diagnostics: { label: 'Diagnóstico', Icon: Activity },
  'version-control': { label: 'Control de versiones', Icon: GitBranch },
  networking: { label: 'Redes', Icon: Router },
  security: { label: 'Seguridad', Icon: ShieldCheck },
  'technical-leadership': { label: 'Liderazgo técnico', Icon: Users },
  'ai-assisted-engineering': { label: 'Ingeniería asistida por IA', Icon: BrainCircuit },
} satisfies Record<Capability['domain'], KnowledgePresentation>;

export const technologyCategories = {
  language: { label: 'Lenguajes', Icon: CodeXml },
  framework: { label: 'Frameworks', Icon: Layers },
  library: { label: 'Librerías', Icon: Library },
  database: { label: 'Bases de datos', Icon: Database },
  storage: { label: 'Almacenamiento', Icon: HardDrive },
  'data-format': { label: 'Formatos de datos', Icon: FileBraces },
  'data-platform': { label: 'Plataformas de datos', Icon: DatabaseZap },
  cloud: { label: 'Computación en la nube', Icon: Cloud },
  messaging: { label: 'Mensajería e integración', Icon: MessagesSquare },
  runtime: { label: 'Entornos de ejecución', Icon: Cpu },
  infrastructure: { label: 'Infraestructura', Icon: Container },
  tooling: { label: 'Herramientas', Icon: Wrench },
  testing: { label: 'Pruebas', Icon: FlaskConical },
  security: { label: 'Seguridad', Icon: ShieldCheck },
} satisfies Record<Technology['category'], KnowledgePresentation>;

/**
 * Every technology that can be listed on the site.
 * `icon` is a slug from https://simpleicons.org (file name without .svg).
 * Leave it out when the brand is not available there: a lettered mark is drawn instead.
 */
export type TechCategory = 'language' | 'data' | 'web' | 'tools';

interface Tech {
  label: string;
  category: TechCategory;
  icon?: string;
}

export const technologies = {
  python: { label: 'Python', category: 'language', icon: 'python' },
  java: { label: 'Java', category: 'language' },
  c: { label: 'C', category: 'language', icon: 'c' },
  cpp: { label: 'C++', category: 'language', icon: 'cplusplus' },
  javascript: { label: 'JavaScript', category: 'language', icon: 'javascript' },
  typescript: { label: 'TypeScript', category: 'language', icon: 'typescript' },
  sql: { label: 'SQL', category: 'language' },
  r: { label: 'R', category: 'language', icon: 'r' },

  pandas: { label: 'pandas', category: 'data', icon: 'pandas' },
  numpy: { label: 'NumPy', category: 'data', icon: 'numpy' },
  scikitlearn: { label: 'scikit-learn', category: 'data', icon: 'scikitlearn' },
  tensorflow: { label: 'TensorFlow', category: 'data', icon: 'tensorflow' },
  keras: { label: 'Keras', category: 'data', icon: 'keras' },
  pytorch: { label: 'PyTorch', category: 'data', icon: 'pytorch' },
  jupyter: { label: 'Jupyter', category: 'data', icon: 'jupyter' },
  knime: { label: 'KNIME', category: 'data', icon: 'knime' },
  powerbi: { label: 'Power BI', category: 'data' },
  postgresql: { label: 'PostgreSQL', category: 'data', icon: 'postgresql' },
  mysql: { label: 'MySQL', category: 'data', icon: 'mysql' },

  html: { label: 'HTML', category: 'web', icon: 'html5' },
  css: { label: 'CSS', category: 'web', icon: 'css' },
  react: { label: 'React', category: 'web', icon: 'react' },
  nodejs: { label: 'Node.js', category: 'web', icon: 'nodedotjs' },
  astro: { label: 'Astro', category: 'web', icon: 'astro' },

  git: { label: 'Git', category: 'tools', icon: 'git' },
  github: { label: 'GitHub', category: 'tools', icon: 'github' },
  docker: { label: 'Docker', category: 'tools', icon: 'docker' },
  linux: { label: 'Linux', category: 'tools', icon: 'linux' },
  latex: { label: 'LaTeX', category: 'tools', icon: 'latex' },
  excel: { label: 'Excel', category: 'tools' },
  odoo: { label: 'Odoo', category: 'tools', icon: 'odoo' },
  figma: { label: 'Figma', category: 'tools', icon: 'figma' },
} satisfies Record<string, Tech>;

export type TechId = keyof typeof technologies;

export const categoryOrder: TechCategory[] = ['language', 'data', 'web', 'tools'];

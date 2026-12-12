/**
 * Every technology that can be listed on the site.
 * `icon` is a slug from https://simpleicons.org (file name without .svg).
 * Leave it out when the brand is not available there: a lettered mark is drawn instead.
 */
export type TechCategory = 'language' | 'data' | 'web' | 'systems' | 'tools';

interface Tech {
  label: string;
  category: TechCategory;
  icon?: string;
}

export const technologies = {
  python: { label: 'Python', category: 'language', icon: 'python' },
  cpp: { label: 'C++', category: 'language', icon: 'cplusplus' },
  c: { label: 'C', category: 'language', icon: 'c' },
  java: { label: 'Java', category: 'language' },
  javascript: { label: 'JavaScript', category: 'language', icon: 'javascript' },
  sql: { label: 'SQL', category: 'language' },
  r: { label: 'R', category: 'language', icon: 'r' },
  haskell: { label: 'Haskell', category: 'language', icon: 'haskell' },
  bash: { label: 'Bash', category: 'language', icon: 'gnubash' },
  vhdl: { label: 'VHDL', category: 'language' },
  assembly: { label: 'ARM assembly', category: 'language' },

  pandas: { label: 'pandas', category: 'data', icon: 'pandas' },
  numpy: { label: 'NumPy', category: 'data', icon: 'numpy' },
  scikitlearn: { label: 'scikit-learn', category: 'data', icon: 'scikitlearn' },
  tensorflow: { label: 'TensorFlow', category: 'data', icon: 'tensorflow' },
  keras: { label: 'Keras', category: 'data', icon: 'keras' },
  matplotlib: { label: 'Matplotlib', category: 'data' },
  jupyter: { label: 'Jupyter', category: 'data', icon: 'jupyter' },
  knime: { label: 'KNIME', category: 'data', icon: 'knime' },
  weka: { label: 'Weka', category: 'data' },
  powerbi: { label: 'Power BI', category: 'data' },
  tableau: { label: 'Tableau', category: 'data' },
  oracle: { label: 'Oracle Database', category: 'data' },
  postgresql: { label: 'PostgreSQL', category: 'data', icon: 'postgresql' },
  mysql: { label: 'MySQL', category: 'data', icon: 'mysql' },
  mongodb: { label: 'MongoDB', category: 'data', icon: 'mongodb' },
  cassandra: { label: 'Cassandra', category: 'data', icon: 'apachecassandra' },
  sqlite: { label: 'SQLite', category: 'data', icon: 'sqlite' },
  sage: { label: 'SageMath', category: 'data', icon: 'sagemath' },
  rstudio: { label: 'RStudio', category: 'data', icon: 'rstudioide' },

  html: { label: 'HTML', category: 'web', icon: 'html5' },
  css: { label: 'CSS', category: 'web', icon: 'css' },
  nodejs: { label: 'Node.js', category: 'web', icon: 'nodedotjs' },
  express: { label: 'Express', category: 'web', icon: 'express' },
  flask: { label: 'Flask', category: 'web', icon: 'flask' },
  react: { label: 'React', category: 'web', icon: 'react' },
  flutter: { label: 'Flutter', category: 'web', icon: 'flutter' },
  android: { label: 'Android Studio', category: 'web', icon: 'androidstudio' },

  aws: { label: 'AWS', category: 'systems' },
  azure: { label: 'Azure', category: 'systems' },
  gcp: { label: 'Google Cloud', category: 'systems', icon: 'googlecloud' },
  docker: { label: 'Docker', category: 'systems', icon: 'docker' },
  linux: { label: 'Linux', category: 'systems', icon: 'linux' },
  vmware: { label: 'VMware', category: 'systems', icon: 'vmware' },
  mpi: { label: 'MPI', category: 'systems' },
  cuda: { label: 'CUDA', category: 'systems', icon: 'nvidia' },
  arduino: { label: 'Arduino', category: 'systems', icon: 'arduino' },
  ros2: { label: 'ROS 2', category: 'systems', icon: 'ros' },
  logisim: { label: 'Logisim', category: 'systems' },
  keil: { label: 'Keil µVision', category: 'systems' },

  git: { label: 'Git', category: 'tools', icon: 'git' },
  github: { label: 'GitHub', category: 'tools', icon: 'github' },
  postman: { label: 'Postman', category: 'tools', icon: 'postman' },
  eclipse: { label: 'Eclipse', category: 'tools', icon: 'eclipseide' },
  flexbison: { label: 'Flex and Bison', category: 'tools' },
  axure: { label: 'Axure RP', category: 'tools' },
  odoo: { label: 'Odoo', category: 'tools', icon: 'odoo' },
  tesseract: { label: 'Tesseract OCR', category: 'tools' },
  audacity: { label: 'Audacity', category: 'tools', icon: 'audacity' },
  excel: { label: 'Excel', category: 'tools' },
  m365: { label: 'Microsoft 365', category: 'tools' },
} satisfies Record<string, Tech>;

export type TechId = keyof typeof technologies;

export const categoryOrder: TechCategory[] = ['language', 'data', 'web', 'systems', 'tools'];

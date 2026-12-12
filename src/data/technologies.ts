/**
 * Every technology that can be listed on the site, with its coloured logo.
 *
 * `icon` says where the logo comes from:
 *   devicon:<name>   devicon package, <name>-original.svg (or -plain.svg)
 *   logos:<name>     Iconify "logos" set
 *   vscode:<name>    Iconify "vscode-icons" set
 *   si:<slug>        Simple Icons, filled with the brand colour
 *   file:<name>      a file already in public/tech/
 * After adding or changing one, run `npm run icons` to regenerate public/tech/.
 */
export type TechCategory = 'language' | 'data' | 'vision' | 'web' | 'systems' | 'tools';

export interface Tech {
  label: string;
  category: TechCategory;
  icon: string;
}

export const technologies = {
  python: { label: 'Python', category: 'language', icon: 'devicon:python' },
  cpp: { label: 'C++', category: 'language', icon: 'devicon:cplusplus' },
  c: { label: 'C', category: 'language', icon: 'devicon:c' },
  java: { label: 'Java', category: 'language', icon: 'devicon:java' },
  javascript: { label: 'JavaScript', category: 'language', icon: 'devicon:javascript' },
  sql: { label: 'SQL', category: 'language', icon: 'vscode:file-type-sql' },
  r: { label: 'R', category: 'language', icon: 'devicon:r' },
  matlab: { label: 'MATLAB', category: 'language', icon: 'devicon:matlab' },
  haskell: { label: 'Haskell', category: 'language', icon: 'devicon:haskell' },
  bash: { label: 'Bash', category: 'language', icon: 'devicon:bash' },
  vhdl: { label: 'VHDL', category: 'language', icon: 'vscode:file-type-vhdl' },
  assembly: { label: 'ARM assembly', category: 'language', icon: 'vscode:file-type-assembly' },
  latex: { label: 'LaTeX', category: 'language', icon: 'file:latex.svg' },

  pandas: { label: 'pandas', category: 'data', icon: 'devicon:pandas' },
  numpy: { label: 'NumPy', category: 'data', icon: 'devicon:numpy' },
  scipy: { label: 'SciPy', category: 'data', icon: 'si:scipy' },
  scikitlearn: { label: 'scikit-learn', category: 'data', icon: 'devicon:scikitlearn' },
  tensorflow: { label: 'TensorFlow', category: 'data', icon: 'devicon:tensorflow' },
  keras: { label: 'Keras', category: 'data', icon: 'devicon:keras' },
  pytorch: { label: 'PyTorch', category: 'data', icon: 'devicon:pytorch' },
  matplotlib: { label: 'Matplotlib', category: 'data', icon: 'devicon:matplotlib' },
  jupyter: { label: 'Jupyter', category: 'data', icon: 'devicon:jupyter' },
  knime: { label: 'KNIME', category: 'data', icon: 'si:knime' },
  weka: { label: 'Weka', category: 'data', icon: 'file:weka.png' },
  powerbi: { label: 'Power BI', category: 'data', icon: 'logos:microsoft-power-bi' },
  tableau: { label: 'Tableau', category: 'data', icon: 'logos:tableau-icon' },
  oracle: { label: 'Oracle Database', category: 'data', icon: 'file:oracle.svg' },
  postgresql: { label: 'PostgreSQL', category: 'data', icon: 'devicon:postgresql' },
  mysql: { label: 'MySQL', category: 'data', icon: 'devicon:mysql' },
  mongodb: { label: 'MongoDB', category: 'data', icon: 'devicon:mongodb' },
  cassandra: { label: 'Cassandra', category: 'data', icon: 'devicon:cassandra' },
  sqlite: { label: 'SQLite', category: 'data', icon: 'devicon:sqlite' },
  sage: { label: 'SageMath', category: 'data', icon: 'si:sagemath' },
  rstudio: { label: 'RStudio', category: 'data', icon: 'devicon:rstudio' },

  opencv: { label: 'OpenCV', category: 'vision', icon: 'devicon:opencv' },
  colmap: { label: 'COLMAP', category: 'vision', icon: 'file:colmap.png' },
  open3d: { label: 'Open3D', category: 'vision', icon: 'file:open3d.png' },
  eigen: { label: 'Eigen', category: 'vision', icon: 'file:eigen.png' },
  ros2: { label: 'ROS 2', category: 'vision', icon: 'devicon:ros' },
  gazebo: { label: 'Gazebo', category: 'vision', icon: 'devicon:gazebo' },
  blender: { label: 'Blender', category: 'vision', icon: 'devicon:blender' },

  html: { label: 'HTML', category: 'web', icon: 'devicon:html5' },
  css: { label: 'CSS', category: 'web', icon: 'devicon:css3' },
  nodejs: { label: 'Node.js', category: 'web', icon: 'devicon:nodejs' },
  express: { label: 'Express', category: 'web', icon: 'devicon:express' },
  flask: { label: 'Flask', category: 'web', icon: 'devicon:flask' },
  react: { label: 'React', category: 'web', icon: 'devicon:react' },
  flutter: { label: 'Flutter', category: 'web', icon: 'devicon:flutter' },
  android: { label: 'Android Studio', category: 'web', icon: 'devicon:androidstudio' },

  aws: { label: 'AWS', category: 'systems', icon: 'logos:aws' },
  azure: { label: 'Azure', category: 'systems', icon: 'devicon:azure' },
  gcp: { label: 'Google Cloud', category: 'systems', icon: 'devicon:googlecloud' },
  docker: { label: 'Docker', category: 'systems', icon: 'devicon:docker' },
  linux: { label: 'Linux', category: 'systems', icon: 'devicon:linux' },
  vmware: { label: 'VMware', category: 'systems', icon: 'file:vmware.svg' },
  mpi: { label: 'MPI', category: 'systems', icon: 'file:mpi.png' },
  opencl: { label: 'OpenCL', category: 'systems', icon: 'vscode:file-type-opencl' },
  cuda: { label: 'CUDA', category: 'systems', icon: 'vscode:file-type-cuda' },
  arduino: { label: 'Arduino', category: 'systems', icon: 'devicon:arduino' },
  logisim: { label: 'Logisim', category: 'systems', icon: 'file:logisim.png' },
  keil: { label: 'Keil µVision', category: 'systems', icon: 'logos:arm' },

  git: { label: 'Git', category: 'tools', icon: 'devicon:git' },
  github: { label: 'GitHub', category: 'tools', icon: 'devicon:github' },
  postman: { label: 'Postman', category: 'tools', icon: 'devicon:postman' },
  eclipse: { label: 'Eclipse', category: 'tools', icon: 'devicon:eclipse' },
  flexbison: { label: 'Flex and Bison', category: 'tools', icon: 'logos:gnu' },
  axure: { label: 'Axure RP', category: 'tools', icon: 'file:axure.png' },
  odoo: { label: 'Odoo', category: 'tools', icon: 'file:odoo.svg' },
  audacity: { label: 'Audacity', category: 'tools', icon: 'si:audacity' },
  excel: { label: 'Excel', category: 'tools', icon: 'vscode:file-type-excel' },
  m365: { label: 'Microsoft 365', category: 'tools', icon: 'logos:microsoft-icon' },
} satisfies Record<string, Tech>;

export type TechId = keyof typeof technologies;

export const categoryOrder: TechCategory[] = ['language', 'data', 'vision', 'web', 'systems', 'tools'];

/** Public URL of a technology's logo (generated into public/tech/ by `npm run icons`). */
export function iconUrl(id: TechId) {
  const icon = technologies[id].icon;
  return icon.startsWith('file:') ? `/tech/${icon.slice(5)}` : `/tech/${id}.svg`;
}

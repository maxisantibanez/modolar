export interface Project {
  sector: string;
  title: string;
  problem: string;
  solution: string;
  screen: string;
  quantity: string;
  samples: {
    code: string;
    name: string;
    amount: string;
    state: string;
    detail: string;
  }[];
}

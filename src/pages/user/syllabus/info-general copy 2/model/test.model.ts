export interface Test {
  id?: number;
  name: string;
  description: string;
}

export const TestDefault: Test = {
  name: '',
  description: '',
};

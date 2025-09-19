export interface Floor {
  id: string;
  name: string;
}
export interface Home {
  id: string;
  name: string;
  floors: Floor[];
}

export interface IAppRow {
  appId: string;
  appName: string;
  appSources: string[];
  category: string;
}

export interface IApps {
  appRows: IAppRow[];
  totalCount: number;
}

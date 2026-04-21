export interface RepoType{
    id:number;
    name:string;
    forks:number;
    watchers:number;
    html_url:string;
}

export type ReposList = RepoType[]

export interface UserData{
    name:string | null;
    avatar_url:string | null;
    followers:number | null;
    bio:string | null;
}


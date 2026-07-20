export interface Movie {
    readonly id:number;
    readonly title:string;
    readonly originalTitle:string;
    readonly overview:string;
    readonly posterUrl:string;
    readonly releaseDate:string;
    readonly rating:number;
    readonly genres:string[];
}
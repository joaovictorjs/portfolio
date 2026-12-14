export interface Project {
    id: string;
    titleKey: string;
    descriptionKey: string;
    stack: string[];
    homepage: string | null;
    repoUrl: string;
}

import { createLocalStorageCollection } from "../../../../core/lib/local-storage-collection";
import type { Project } from "../../domain/models/project";
import type { ProjectRepository } from "../../domain/repositories/project-repository";
import { seedProjects } from "../constants/seed-projects";

const collection = createLocalStorageCollection<Project>(
	"alsa-medic-projects",
	seedProjects,
);

export const localStorageProjectRepository: ProjectRepository = {
	getProjects: () => collection.read(),

	deleteProject: (id) => {
		collection.write(collection.read().filter((item) => item.id !== id));
	},

	saveProject: (project) => {
		const projects = collection.read();
		const exists = projects.some((item) => item.id === project.id);
		collection.write(
			exists
				? projects.map((item) => (item.id === project.id ? project : item))
				: [...projects, project],
		);
	},
};

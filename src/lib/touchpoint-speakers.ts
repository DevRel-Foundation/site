export interface TouchpointSpeaker {
	name: string;
	role?: string;
	company?: string;
	image?: string;
	topic: string;
	date: string;
}

export const TOUCHPOINT_SPEAKERS: TouchpointSpeaker[] = [
	{
		name: 'Max Körbächer',
		role: 'Founder & Chief Technology Advisor',
		company: 'Liquid Reply',
		image: 'https://avatars.githubusercontent.com/mkorbi?s=192',
		topic: 'The Infrastructure Factory',
		date: '2026-11-11'
	},
	{
		name: 'Kate Astrid',
		role: 'Senior Product Engineer',
		image:
			'https://media2.dev.to/dynamic/image/width=192,height=192,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.us-east-2.amazonaws.com%2Fuploads%2Fuser%2Fprofile_image%2F1154209%2F48fdfa0a-d2bf-4410-bb49-6fcec9e039da.jpeg',
		topic: 'From Slides to Websites',
		date: '2026-11-25'
	},
	{
		name: 'Raul Jimenez Ortega',
		company: 'Esri',
		image: 'https://avatars.githubusercontent.com/hhkaos?s=192',
		topic: 'OpenTechEvents Specification',
		date: '2026-12-09'
	},
	{
		name: 'Waldek Mastykarz',
		role: 'Developer Advocate',
		company: 'Microsoft',
		image: 'https://avatars.githubusercontent.com/waldekmastykarz?s=192',
		topic: 'AI agents are your new developer audience',
		date: '2026-12-16'
	},
	{
		name: 'Garry Trinder',
		role: 'Senior Cloud Advocate',
		company: 'Microsoft',
		image: 'https://avatars.githubusercontent.com/garrytrinder?s=192',
		topic: 'AI agents are your new developer audience',
		date: '2026-12-16'
	},
	{
		name: 'Marcos Placona',
		image: 'https://avatars.githubusercontent.com/mplacona?s=192',
		topic: 'Write it down once: giving DevRel agents the context they keep asking for',
		date: '2027-01-13'
	},
	{
		name: 'Simran Kumari',
		company: 'OpenObserve',
		image: 'https://avatars.githubusercontent.com/simranquirky?s=192',
		topic: 'The Boring 80% of Blogging: How a Small Team Automated Everything',
		date: '2027-01-20'
	}
];

export const OPEN_SLOT_LABEL = 'March 2027';

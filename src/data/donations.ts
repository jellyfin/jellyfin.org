type Link = {
  name: string;
  url: string;
};

export type DonationTarget = {
  title: string;
  roles: Array<string>;
  links: Array<Link>;
};

export enum MiscRoles {
  Mod = 'Moderator',
  CommunityMod = 'Community Moderator',
  CoreTeam = 'Core Team',
  ReleaseManager = 'Release Manager',
  InfastructureAdmin = 'Infastructure Administrator',
  ProjectLeader = 'Project Leader',
  Tooling = 'Tooling/Packaging Developer'
}

export enum Projects {
  Server = 'Jellyfin Server',
  Xbox = 'Jellyfin for Xbox',
  Roku = 'Jellyfin for Roku',
  ATV = 'Jellyfin for Android TV',
  Android = 'Jellyfin for Android',
  Swiftfin = 'Swiftfin',
  Vue = 'Jellyfin Vue',
  JellyfinWeb = 'Jellyfin Web',
  IOS = 'Jellyfin for iOS',
  Kodi = 'Jellyfin for Kodi',
  Documentation = 'Jellyfin Documentation'
}

export enum ProjectRole {
  SubprojectLead = 'Subproject Lead',
  Contributor = 'Contributor'
}

export enum SponsorTypes {
  GithubSponsor = 'Github Sponsors',
  BuyMeACoffee = 'Buy Me a Coffee',
  Patreon = 'Patreon',
  Liberapay = 'Liberapay',
  KoFi = 'ko-fi'
}

function GetProjectRole(project: Projects, roleInProject: ProjectRole) {
  return `${project} ${roleInProject}`;
}

export const donations: Array<DonationTarget> = [
  {
    title: 'Jean-Pierre Bachmann (JPVenson)',
    roles: [
      GetProjectRole(Projects.Xbox, ProjectRole.SubprojectLead),
      GetProjectRole(Projects.Server, ProjectRole.Contributor),
      MiscRoles.Mod
    ],
    links: [
      {
        url: 'https://buymeacoffee.com/venson',
        name: SponsorTypes.BuyMeACoffee
      }
    ]
  },
  {
    title: '1hitsong',
    roles: [GetProjectRole(Projects.Roku, ProjectRole.SubprojectLead)],
    links: [
      {
        url: 'https://buymeacoffee.com/1hitsong',
        name: SponsorTypes.BuyMeACoffee
      },
      {
        url: 'https://github.com/sponsors/1hitsong',
        name: SponsorTypes.GithubSponsor
      }
    ]
  },
  {
    title: 'Jimi (jimdogx)',
    roles: [GetProjectRole(Projects.Roku, ProjectRole.Contributor)],
    links: [
      {
        url: 'https://buymeacoffee.com/jimdogx',
        name: SponsorTypes.BuyMeACoffee
      }
    ]
  },
  {
    title: 'Niels van Velzen',
    roles: [
      MiscRoles.CoreTeam,
      GetProjectRole(Projects.ATV, ProjectRole.SubprojectLead),
      GetProjectRole(Projects.Android, ProjectRole.SubprojectLead)
    ],
    links: [
      {
        url: 'https://github.com/sponsors/nielsvanvelzen',
        name: SponsorTypes.GithubSponsor
      },
      {
        url: 'https://buymeacoffee.com/nielsvanvelzen',
        name: SponsorTypes.BuyMeACoffee
      }
    ]
  },
  {
    title: 'Tim Gels',
    roles: [MiscRoles.CommunityMod, GetProjectRole(Projects.Xbox, ProjectRole.Contributor)],
    links: [
      {
        url: 'https://github.com/sponsors/TimGels',
        name: SponsorTypes.GithubSponsor
      },
      {
        url: 'https://buymeacoffee.com/timgels',
        name: SponsorTypes.BuyMeACoffee
      }
    ]
  },
  {
    title: 'Joshua Boniface',
    roles: [MiscRoles.ProjectLeader, MiscRoles.ReleaseManager, MiscRoles.InfastructureAdmin],
    links: [
      {
        url: 'https://github.com/sponsors/joshuaboniface',
        name: SponsorTypes.GithubSponsor
      },
      {
        url: 'https://patreon.com/joshuaboniface',
        name: SponsorTypes.Patreon
      }
    ]
  },
  {
    title: 'Ethan Pippin',
    roles: [GetProjectRole(Projects.Swiftfin, ProjectRole.SubprojectLead)],
    links: [
      {
        url: 'https://github.com/sponsors/LePips',
        name: SponsorTypes.GithubSponsor
      }
    ]
  },
  {
    title: 'Fernando Fernández (ferferga)',
    roles: [GetProjectRole(Projects.Vue, ProjectRole.SubprojectLead)],
    links: [
      {
        url: 'https://github.com/sponsors/ferferga',
        name: SponsorTypes.GithubSponsor
      }
    ]
  },
  {
    title: 'Bill Thornton',
    roles: [
      MiscRoles.CoreTeam,
      GetProjectRole(Projects.JellyfinWeb, ProjectRole.SubprojectLead),
      GetProjectRole(Projects.IOS, ProjectRole.SubprojectLead)
    ],
    links: [
      {
        url: 'https://github.com/sponsors/thornbill',
        name: SponsorTypes.GithubSponsor
      },
      {
        url: 'https://buymeacoffee.com/thornbill',
        name: SponsorTypes.BuyMeACoffee
      }
    ]
  },
  {
    title: 'Bond_009',
    roles: [MiscRoles.CoreTeam, GetProjectRole(Projects.Server, ProjectRole.Contributor)],
    links: [
      {
        url: 'https://liberapay.com/Bond_009',
        name: SponsorTypes.Liberapay
      },
      {
        url: 'https://github.com/sponsors/Bond-009',
        name: SponsorTypes.GithubSponsor
      }
    ]
  },
  {
    title: 'Odd Stråbø',
    roles: [GetProjectRole(Projects.Kodi, ProjectRole.SubprojectLead), MiscRoles.Tooling],
    links: [
      {
        url: 'https://github.com/sponsors/oddstr13',
        name: SponsorTypes.GithubSponsor
      },
      {
        url: 'https://ko-fi.com/oddstr13',
        name: SponsorTypes.KoFi
      },
      {
        url: 'https://buymeacoffee.com/oddstr13',
        name: SponsorTypes.BuyMeACoffee
      }
    ]
  },
  {
    title: 'BotBlake',
    roles: [MiscRoles.CommunityMod, GetProjectRole(Projects.Documentation, ProjectRole.Contributor)],
    links: [
      {
        url: 'https://github.com/sponsors/botblake',
        name: SponsorTypes.GithubSponsor
      }
    ]
  }
];

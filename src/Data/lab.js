/*
  HOME LAB DIAGRAM — edit this file when the lab changes.

  path    The route from the internet into the lab, left to right.
          `link` is the label on the connection to the NEXT stop.
  hosts   The physical machines. Each one gets a card. `inRack` ones are drawn inside the rack, and one is outside it.
          link      The speed of its connection to the switches.
          services  The things worth showing. Each becomes a button.
          total     How many VMs/containers/services the host really runs.
                    The diagram shows "and N more" for the rest.

  To add a VM:    add { id, name, runs, note } to a host's services.
  To add a host:  add { id, name, tag, link, note } to hosts.
  Every id must be unique. Keep notes to a sentence or two.
  `short` is the line under a name beside the rack drawing at the top of the page.
  The drawing itself is in src/Components/RackElevation/RackElevation.js.
  Never put IP addresses, hostnames, ports or admin URLs in here.
*/

export const lab = {
  updated: 'December 2026',

  path: [
    { id: 'isp', name: 'Internet', detail: 'My ISP', link: 'Fibre' },
    { id: 'router', name: 'Router', detail: 'Home network and the way out', link: '10Gb uplink' },
    { id: 'switches', name: 'Lab switches', short: 'Gigabit and 2.5Gb', detail: 'A gigabit PoE switch that powers the Pis, a 2.5Gb switch for the workstation, and two patch panels' },
  ],

  hosts: [
    {
      id: 'lilred',
      name: 'LilRed',
      tag: 'Raspberry Pi, personal assistant',
      short: 'Personal assistant',
      link: 'Gigabit PoE',
      inRack: true,
      note: 'A Raspberry Pi running Hermes Agent as my personal assistant. I\u00a0message it on Discord and it manages my calendar, starts and stops VMs, and checks on the lab for me.',
    },
    {
      id: 'services-pi',
      name: 'Always-on services',
      tag: 'Raspberry Pi, 24/7 LAN services',
      short: 'DNS, VPN and proxy',
      link: 'Gigabit PoE',
      inRack: true,
      note: 'A second Pi for anything that has to stay up all day. Keeping these off the workstation means I can restart it without the network losing DNS or VPN.',
      services: [
        { id: 'wireguard', name: 'WireGuard', runs: 'VPN', note: 'My VPN. It is how I get into the lab securely when I am away from home.' },
        { id: 'pihole', name: 'Pi-hole', runs: 'DNS', note: 'DNS for the LAN, with ad blocking for every device on it.' },
        { id: 'nginx', name: 'Nginx', runs: 'Reverse proxy', note: 'A reverse proxy in front of my self-hosted services, so I open them by name instead of by port number.' },
      ],
    },
    {
      id: 'proxmox',
      name: 'Proxmox workstation',
      tag: 'Type 1 hypervisor, 15\u00a0VMs and containers',
      short: '15 VMs and containers',
      link: '2.5Gb',
      total: 15,
      note: 'A workstation I built that runs Proxmox on bare metal. Every job gets its own virtual machine or LXC container, and I set up, update and troubleshoot all of them.',
      services: [
        { id: 'ai', name: 'AI server', runs: 'llama.cpp, GPU passthrough', note: 'The graphics cards are passed straight through to this VM, where llama.cpp runs AI models locally instead of in the cloud.' },
        { id: 'jellyfin', name: 'Jellyfin', runs: 'Media server', note: 'Movies and shows, streamed to devices around the house.' },
        { id: 'immich', name: 'Immich', runs: 'Photo storage', note: 'Photo storage that stays on my own hardware.' },
        { id: 'forge', name: 'Forge', runs: 'My fitness tracker', note: 'A fitness tracking app with AI built in. I host it here and use it for my own training.' },
        { id: 'gaming', name: 'Gaming', runs: 'Windows, Moonlight', note: 'A Windows VM for games and emulation, streamed to other devices on the LAN with Moonlight.' },
      ],
    },
  ],
};

export interface ChangelogEntry {
  version: string
  label: string       // short pill label
  pro?: boolean
  sections: { heading?: string; items: string[] }[]
}

// Ordered list, newest entry has to be on top
export const changelog: ChangelogEntry[] = [
  {
    version: '5.1.0', label: '5.1.0', pro: false,
    sections: [
      { heading: '', items: [
        '<strong>Linux</strong>' +
          '<br>- added Linux support' +
          '<br>- see <a href="#linux">Linux section</a> or readme file for install guide',
        '<strong>relative widget</strong>' +
          '<br>- added break even position and predicted points gain/loss for ranked races',
        '<strong>position bar</strong> <span class="tag-pro">Pro</span>' +
          '<br>- added a relative position bar' +
          '<br>- gap to, lap times, rat/rep and more about drivers ahead of and behind you',
        '<strong>Twitch</strong>' +
          '<br>- added an optional widget that shows your Twitch chat',
        '<strong>VR</strong>' +
          '<br>- improved curved hud rendering',
        '<strong>analysis group</strong>' +
          '<br>- added resizing for multipage widget',
        '<strong>various</strong>' +
          '<br>- added a master volume slider' +
          '<br>- added arrow-key resizing hotkey (Ctrl+ArrowUp=bigger, Ctrl+ArrowDown=smaller)',
      ]},
    ],
  },
  {
    version: '4.2.0', label: '4.2.0', pro: false,
    sections: [
      { heading: '', items: [
        '<strong>ranked schedule</strong>' +
          '<br>- new design, more info, made the widget free' +
          '<br>- Pro-features: notifications for and # of ranked signups' +
          '<br>- added settings for the new schedule functions (general tab)',
        '<strong>tireanalysis</strong>' +
          '<br>- added optimal pressure recommendations' +
          '<br>- added temp strips',
        '<strong>brake bias</strong>' +
          '<br>- added mini widget for brake bias<br>- disabled by default',
        '<strong>hotkeys</strong>' +
          '<br>- layout cycling (Ctrl+Shift+L/K) works outside edit mode' +
          '<br>so you can switch layouts while driving',
        '<strong>settings menu</strong>' +
          '<br>- added automatic scaling and manual setting (general tab)' +
          '<br>- improved scroll, you can drag window content now' +
          '<br>- added -/+ buttons to sliders' +
          '<br>- added class colour pins, so your favourite class always gets the same colour',
        '<strong>edit mode</strong>' +
          '<br>- added widget snap option (menu bar)' +
          '<br>- changed mouse grab from centered to where you click' +
          '<br>- added widget nudging with keyboard arrow keys' +
          '<br>- reduced resize sensitivity for higher resolutions',
        '<strong>various</strong>' +
          '<br>- improved incident detection and accounting' +
          '<br>- improved fuel and lap estimations' +
          '<br>- fixed a critical VR bug, thanks to pixelcowboy for reporting and debugging' +
          '<br>- various improvements and fixes',
      ]},
    ],
  },
  {
    version: '4.0.0', label: '4.0.0', pro: false,
    sections: [
      { heading: '', items: [
        '<strong>VR support</strong>added (dxvk only)',
        '<strong>LED start lights panel</strong><br>(incl. rolling starts and reaction time)',
        '<strong>standings tower</strong><br>added customsation settings',
        'improved dx9 performance',
        '<strong>country flags</strong> for all players in mp',
        'fixed track map scaling',
        'improved data fetching',
        'class names of mixed performance classes now flip in standings',
        'disabled hud in instant replay',
        'adapted schedule widget for ranked series',
      ]},
    ],
  },
  {
    version: '3.1.0', label: '3.1.0', pro: false,
    sections: [
      { heading: '', items: [
        '<strong>standings tower</strong><br>added leaderboard mode',
        '<strong>schedule widget</strong><br>adapted to new message type',
        '<strong>race control</strong><br>adapted sector yellow distance to game changes',
      ]},
    ],
  },
  {
    version: '3.0.1', label: '3.0.1', pro: false,
    sections: [
      { heading: '', items: [
        '<strong>native Vulkan port</strong><br>ultimate performance<br>start game in DXVK mode to use this',
        '<strong>new settings menu</strong><br>shown in-game, no more extra window',
        '<strong>sector times widget</strong><br>added alltime best sector times tracking',
        '<strong>fps widget</strong><br>added metrics including frametime, percentiles, stutter and more',
        '<strong>Input graph</strong>' +
          '<br>added TC and ABS tracking as yellow lines',
        '<strong>Start lights</strong><br>added beep signaling the start lights sequence',
        'added sector number to digi flag yellow',
        'added <strong>rpm bar blink</strong> when pit limiter active',
        'tower shows class-leader lap number and time',
        'improved battery widget regeneration detection',
        'fixed rare bug in input graph (thanks to elnossa for bug report)',
        'fixed off-track message bug (thanks to elnossa for bug report)',
        '<span class="tag-pro">Pro</span> added <strong>vehicle dynamics widget</strong>' +
          '<br>centre of gravity and load balance graphs',
        '<span class="tag-pro">Pro</span> added tire dirt visual',
        '<span class="tag-pro">Pro</span> added class-based lap projection info',
      ]},
    ],
  },
  {
    version: '2.0.2', label: '2.0.2', pro: true,
    sections: [
      { heading: '', items: [
        '<strong>Input graph</strong>' +
          '<br>added TC and ABS tracking',
        'added <strong>rpm bar blink</strong> when pit limiter active',
        '<span class="tag-pro">Pro</span> added <strong>vehicle dynamics widget</strong>' +
          '<br>centre of gravity and load balance graphs',
        '<span class="tag-pro">Pro</span> added class-based lap projection info',
        'fixed rare bug in input graph (thanks to elnossa for bug report)',
        'fixed off-track message bug (thanks to elnossa for bug report)',
      ]},
    ],
  },
  {
    version: '2.0.1', label: '2.0.1', pro: false,
    sections: [
      { heading: '', items: [
        'added <strong>personal best tracking</strong><br>incl. delta deference and fuel estimate',
        'added <strong>widget control tabs in settings menu</strong><br>toggle widgets on/off, tune opacity, reset',
        'added <strong>analysis cluster widget</strong><br>group widgets into a multi-page flip widget',
        '<span class="tag-pro">Pro</span> added <strong>ranked schedule</strong><br>shows start times of upcoming ranked races',
        'updated <strong>standings tower</strong><br>extended pit stop info<br>added number of laps since last stop and last stop standing time<br>added setting for pit info cycle interval',
        'added <strong>rating and reputation in Free version</strong>',
        '<strong>fun with flags</strong><br>added nationality flags',
        '<strong>fun with fonts</strong><br>settings menu offers a variety of alternate fonts',
        '<span class="tag-pro">Pro</span> added <strong>class colour picker</strong><br>adjust class colours',
        '<strong>delta bar</strong><br>delta also on invalid laps now',
        '<strong>relative</strong><br>added penalties of drivers around you',
        '<strong>fuel calculator</strong><br>improved predictions for fuel and VE' +
          '<br><span class="tag-pro">Pro</span> added stint average and fuel saving target setting',
        'added <strong>engine widget</strong><br>engine temperatures, settings and power output',
        'extended <strong>brakes widget</strong><br>2x2 layout for temperatures<br>moved brake balance and TC value here',
        'added <strong>off track message</strong>',
        '<strong>pedals widget:</strong><br>changed display value<br>added secondary numeric value',
        'added new <strong>hotkey</strong> Ctrl+Shift+T<br>Toggle the overlay on/off',
        'added new <strong>hotkey</strong> Ctrl+Shift+R<br>Restart the overlay (takes a few seconds)',
      ]},
    ],
  },
  {
    version: '1.3.3', label: '1.3.3', pro: true,
    sections: [
      { heading: '', items: [
        'made <strong>class-based standings tower free</strong>',
        '<strong>standings tower:</strong><br>extended pit stop info<br>added number of laps since last stop and last stop standing time<br>added setting for pit info cycle interval',
        '<strong>fun with flags:</strong><br>added nationality flag in mp modes',
        '<strong>fun with fonts:</strong> settings menu offers a variety of alternate fonts',
        'added <strong>engine widget:</strong><br>engine temperatures, settings and power output',
        'extended <strong>brakes widget:</strong><br>2x2 layout for temperatures<br>moved brake balance and TC value here',
        '<strong>pedals widget:</strong><br>changed display value<br>added secondary numeric value',
        'added new <strong>hotkey:</strong> Ctrl+Shift+T<br>Toggle the overlay on/off',
        'added new <strong>hotkey:</strong> Ctrl+Shift+R<br>Restart the overlay (takes a few seconds)',
        '<strong>fuel calculator:</strong><br><span class="tag-pro">Pro</span> added stint average and fuel saving target setting',
        '<strong>relative widget:</strong><br><span class="tag-pro">Pro</span> added decimal place to rating, replaced "k"',
        '<span class="tag-pro">Pro</span> added <strong>ranked schedule:</strong><br> 4 upcoming ranked mp race start times',
        'removed redundant <strong>car settings widget</strong>',
      ]},
    ],
  },
  {
    version: '1.3.0', label: '1.3.0', pro: true,
    sections: [
      { heading: '', items: [
        '<span class="tag-pro">Pro</span> added <strong>ranked schedule:</strong><br> 4 upcoming ranked mp race start times',
        'added <strong>engine widget:</strong><br>engine temperatures, settings and power output',
        '<span class="tag-pro">Pro</span> <strong>standings tower:</strong><br>extended pit stop info<br>added number of laps since last stop and last stop standing time<br>added setting for pit info cycle interval',
        '<span class="tag-pro">Pro</span> <strong>fuel calculator:</strong><br>added stint average and fuel saving target setting',
        '<span class="tag-pro">Pro</span> <strong>relative widget:</strong><br>added decimal place to rating, replaced "k"',
        'extended <strong>brakes widget:</strong><br>2x2 layout for temperatures<br>moved brake balance and TC value here',
        'removed redundant <strong>car settings widget</strong>',
      ]},
    ],
  },
  {
    version: '1.2.0', label: '1.2.0', pro: false,
    sections: [
      { heading: '', items: [
        'added <strong>track map</strong>:<br><span class="tag-pro">Pro</span> multiclass',
        'made <strong>flat map</strong> widget free',
        '<strong>tyre status</strong>:<br>added flat spot tracking',
        '<strong>input graph</strong>:<br>improved visuals, fixed bug',
        '<strong>damage widget</strong>:<br>made bars thinner, added blinking',
        '<strong>sector times</strong>:<br>removed white highlight, added blinking',
        '<strong>lap time log</strong>:<br><span class="tag-pro">Pro</span> added optimal lap time',
      ]},
    ],
  },
  {
    version: '1.1.0', label: '1.1.0', pro: false,
    sections: [
      { heading: '', items: [
        '<span class="tag-pro">Pro</span> added <strong>tyre analysis</strong> widget:<br> wear, temperature and pressure analytics',
        'added <strong>cheat sheet</strong> widget:<br>display important notes',
        '<strong>fuel calculator</strong>:<br>made the widget free',
        '<strong>pedal input graph</strong>:<br>made the widget free',
        '<strong>lap time log</strong>:<br>made the widget free',
        '<strong>edit mode</strong>:<br>added grid for easier alignment',
        '<strong>misc</strong>:<br>various fixes, improvements and cleanup',
      ]},
    ],
  },
  {
    version: '1.0.0', label: '1.0.0', pro: false,
    sections: [
      { heading: '', items: [
        'future-proofed rendering for upcoming VR version<br>performance increase (footprint < 1%)',
        '<span class="tag-pro">Pro</span> added setting to switch delta reference (session best or all-time best)',
        '<span class="tag-pro">Pro</span> added suspension widget: four ride height bars and a central rake bar',
        '<strong>standings tower</strong>:<br>added per-driver penalty info',
        '<strong>ptp widget</strong>:<br>added countdown timer for ready to use state in LRT (5 seconds)',
        '<strong>lap time log</strong>:<br>added average of all laps (for consistency tracking)<br>fixed sb and pb highlighting',
        '<strong>current lap times</strong>:<br>fixed showing time after session reset',
        '<strong>race control</strong>:<br>updated visuals for leaner look<br>made pit window open message persistent<br>added distance to yellow and sector<br>fixed flag messages firing repeatedly',
      ]},
    ],
  },
  {
    version: '0.9.7', label: '0.9.7', pro: false,
    sections: [
      { heading: 'Beep Beep! Some important changes', items: [
        'Added a settings menu (Ctrl+Shift+S) — removed redundant hotkeys',
        'Added proximity beep (audio radar)',
        'Made temperature text optional via settings',
        'Added setting for coloured pedal bars',
        'Improved lap estimation for time-based sessions → more accurate fuel estimates',
        'Added discharge and brake regen rate (battery widget)',
        'Added all-time personal best tracking ("pb") — session best renamed to "sb"',
        'Tracking of invalid lap times and sector times',
        'Smaller start lights',
        'Improved EV support',
        'Fixed standings info / pit box overlap',
        'Fixed a potential resizing bug in strikethrough logic',
        'Remodeled threading architecture',
        'Further performance optimisations',
        'Updated shared memory support (3.5)',
      ]},
    ],
  },
  {
    version: '0.9.6.1', label: '0.9.6.1', pro: true,
    sections: [
      { items: [
        'added radar fade when no opponents in detection range',
      ]},
    ],
  },
  {
    version: '0.9.6', label: '0.9.6', pro: true,
    sections: [
      { items: [
        'added radar proximity highlighting',
        'added FFB bar',
        'removed unnecessary crosshair from radar',
        'changed default widget placements a bit',
      ]},
    ],
  },
  {
    version: '0.9.5', label: '0.9.5', pro: true,
    sections: [
      { items: [
        'RRO now works in replay mode (some widgets need data unavailable in replays — create a dedicated replay layout)',
        'Reset individual widgets: hold X then left-click the widget',
        'Pit window widget shows pit speed limit on pit request',
        'Fixed pit-open message firing repeatedly',
        'Further performance optimisations',
      ]},
    ],
  },
  {
    version: '0.9.3', label: '0.9.3', pro: false,
    sections: [
      { items: [
        'Optimised app launch',
        'Added overall driver count and strength of field to standings tower header',
        'Per-widget opacity: in edit mode, hold O and left-click a widget to change its opacity',
        'Global opacity hotkey (Ctrl+Shift+O) resets individual opacity settings',
        'Standings tower is now resizable',
        'Added desktop shortcut that launches RRO and RaceRoom together',
        'Fixed RPM bar: removed smoothing',
        'Fixed pedal bars: removed smoothing',
        'Fixed brake balance: was showing rear bias, now shows front bias',
      ]},
      { heading: 'Troubleshooting', items: [
        'App won\'t start: try running as administrator, or launch after the game',
        'Widgets misaligned: in edit mode, right-click-drag to resize slightly — they will snap back to the grid',
        'Afterburner / RTSS: start RRO first, then RTSS',
      ]},
    ],
  },
  {
    version: '0.9.2', label: '0.9.2', pro: false,
    sections: [
      { items: [
        'Added Pedal Input Graph widget',
        'Enabled Fuel Calculator (incl. Virtual Energy)',
        'Enabled Lap Time Log',
        'Enabled Penalty mini widget',
        'Enabled Custom Logo widget (see user guide)',
      ]},
      { heading: 'Pro-only features', items: [
        'Standings: multiclass standings, strength of field',
        'Relative: rated rating and reputation of nearby drivers',
        'Speed: average speed',
        'Tyre Info: wheel lock and spin indicators',
        'Custom steering wheel texture (see user guide)',
      ]},
    ],
  },
  {
    version: '0.9.1', label: '0.9.1', pro: false,
    sections: [
      { items: [
        'Fixed triple screen support',
        'Changed edit mode hotkey to Ctrl+Shift+M',
        'Enabled Radar widget (range toggle: Ctrl+Shift+I)',
        'Enabled FPS widget',
        'Enabled Tyre Info widget',
        'Fixed and updated Relative widget — now visible in practice and qualifying',
        'Added laps-down logic to free Standings widget',
        'Added notifications for edit mode toggle actions',
        'Fixed Session Info text clipping',
        'Further performance optimisations',
      ]},
    ],
  },
]

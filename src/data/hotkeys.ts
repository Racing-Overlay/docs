export interface Hotkey {
  /** key caps, joined with "+" when rendered */
  keys: string[]
  action: string
}

export interface HotkeyGroup {
  title: string
  note?: string
  /** desktop column, 1 = left, 2 = right */
  column: 1 | 2
  items: Hotkey[]
}

export const hotkeyGroups: HotkeyGroup[] = [
  {
    title: 'General',
    column: 1,
    note: 'work anywhere in the game',
    items: [
      { keys: ['Ctrl', 'Shift', 'S'], action: 'open / close settings menu' },
      { keys: ['Ctrl', 'Shift', 'T'], action: 'toggle hud on / off' },
      { keys: ['Ctrl', 'Shift', 'K / L'], action: 'previous / next layout' },
      { keys: ['Ctrl', 'Shift', 'R'], action: 'reload the overlay' },
    ],
  },
  {
    title: 'Edit mode',
    column: 2,
    note: 'while edit mode is on',
    items: [
      { keys: ['Ctrl', 'Shift', 'M'], action: 'toggle edit mode (or use the checkbox)' },
      { keys: ['Left-drag'], action: 'move a widget' },
      { keys: ['Right-drag'], action: 'resize a widget' },
      { keys: ['Arrow keys'], action: 'move the selected widget (click to select)' },
      { keys: ['Shift', 'Arrow keys'], action: 'move it by 1px' },
      { keys: ['Ctrl', 'Arrow ↑/↓'], action: 'resize the selected widget' },
      { keys: ['O', 'Left-click'], action: 'change single widget opacity' },
      { keys: ['Ctrl', 'Shift', 'O'], action: 'cycle global opacity' },
      { keys: ['X', 'Left-click'], action: 'reset single widget' },
      { keys: ['Ctrl', 'Shift', 'X'], action: 'reset all widgets' },
      { keys: ['Ctrl', 'Shift', 'Left-click'], action: 'disable a widget' },
    ],
  },
  {
    title: 'Widget pages',
    column: 1,
    items: [
      { keys: ['Ctrl', 'Shift', 'G'], action: 'flip analysis cluster page' },
      { keys: ['Ctrl', 'Shift', 'W'], action: 'flip cheat sheet page' },
    ],
  },
  {
    title: 'VR',
    column: 1,
    items: [{ keys: ['Ctrl', 'Shift', 'P'], action: 're-centre VR panel' }],
  },
]

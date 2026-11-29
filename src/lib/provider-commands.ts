import { VALIDATOR_COMMAND } from '../components/build/commands'

/** The commands /providers/join prints, checked against `hanzo@9.0.3 <cmd> --help` on 29 Nov 2026. public/llms.txt must carry every one (provider-commands.test.ts). */
export const INSTALL_COMMAND = 'npm install -g hanzo'
export const LOGIN_COMMAND = 'hanzo login'
export const LINK_COMMAND = 'hanzo link'
export const LINK_STATUS_COMMAND = 'hanzo link status'
export { VALIDATOR_COMMAND }

export const PROVIDER_COMMANDS = [INSTALL_COMMAND, LOGIN_COMMAND, LINK_COMMAND, LINK_STATUS_COMMAND, VALIDATOR_COMMAND] as const

let logHandler: ((message: string) => void) | null = null

export function setMixinOrderLogger(handler: ((message: string) => void) | null): void {
  logHandler = handler
}

export function logMixinOrder(message: string): void {
  logHandler?.(message)
}

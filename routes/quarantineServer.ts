/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

export function serveQuarantineFiles () {
  return ({ params, query }: Request, res: Response, next: NextFunction) => {
    const file = params.file

    if (!file.includes('/')) {
      const sanitizedFile = path.relative('ftp/quarantine', file); if (sanitizedFile.startsWith('..')) { res.status(403); return next(new Error('Invalid file path!')); } res.sendFile(path.resolve('ftp/quarantine', sanitizedFile));
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}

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
      const safePath = path.join('ftp/quarantine', file);\nif (safePath.startsWith(path.resolve('ftp/quarantine'))) {\n  res.sendFile(safePath);\n} else {\n  res.status(403);\n  next(new Error('Invalid file path!'));\n}
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}

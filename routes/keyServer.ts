/*
 * Copyright (c) 2014-2026 Bjoern Kimminich & the OWASP Juice Shop contributors.
 * SPDX-License-Identifier: MIT
 */

import path from 'node:path'
import { type Request, type Response, type NextFunction } from 'express'

import * as utils from '../lib/utils'
import * as security from '../lib/insecurity'

export function serveKeyFiles () {
  return ({ params }: Request, res: Response, next: NextFunction) => {
    let file = params.file

    if (!file.includes('/')) {
      file = security.cutOffPoisonNullByte(file)

      const lowered = file.toLowerCase()
      if (utils.endsWith(lowered, '.pub') || utils.endsWith(lowered, '.key') || utils.endsWith(lowered, '.pem')) {
        res.sendFile(path.resolve('encryptionkeys/', file))
      } else {
        res.status(403)
        next(new Error('Only .pub, .key and .pem files are allowed!'))
      }
    } else {
      res.status(403)
      next(new Error('File names cannot contain forward slashes!'))
    }
  }
}




function normalizeAtom(value) {
    if (typeof value !== "string") return value

    const number = Number(value)
    return Number.isNaN(number) ? value : number
}



class BouillonSet extends Set {

    add(value) {
        return super.add(normalizeAtom(value))
    }

    has(value) {
        return super.has(normalizeAtom(value))
    }

    delete(value) {
        return super.delete(normalizeAtom(value))
    }
}



class Collection extends BouillonSet {
    
    meta = new BouillonSet()

    get data() {
        return this
    }
}



class NativeFunc {

    constructor(arity, functionBody) {

        this.functionBody = functionBody
        this.arity = arity
        this.args = []
    }

    newOccurrence() {
        
        return new NativeFunc(this.arity, this.functionBody)        
    }
}



class Bouillon {

    constructor() {

        this.universe = Object.create(null)

        this.work = new Collection()
    }



    thing(name, col) {

        let nn = normalizeAtom(name)

        if (col != null)
            this.universe[nn] = col
        
        return this.universe[nn]
    }



    repl(cmd) {

        let parsed = parser.parse(cmd)
        let lineValues = this.interpretAST(parsed)

        for (let lineValue of lineValues)
            this.work.add(lineValue)
        
        this.work = this.step(this.work)

        return this.stringify(this.work)
    }



    step(col) {

        let that = this



        // recurse on collections

        let col2 = new Collection()

        col.forEach(function(elem) {

            if (elem instanceof Collection)

                col2.add(that.step.call(that, elem))
            else
                col2.add(elem)

        })



        // start building our return value

        let result = new Collection()
        result.meta = new BouillonSet(col.meta)


        
        // replace names with named things from the universe

        col2.forEach(function(elem) {
            
            if (elem instanceof Collection)
                
                result.add(elem)
            
            else {

                if (Object.hasOwn(that.universe, elem))
                    result.add(that.universe[elem])
                else
                    result.add(elem)
            }
        })



        // this result needs to be set as new work value in caller

        return result
    }



    interpretAST(parsed) {
        
        let that = this
        return parsed.map(
            function (token) {
                return that.interpret(token)
            }
        ).filter(function (e) { return e != null })
    }



    interpret(token) {

        if (token.Type == "Collection") {

            let that = this
            let dPart = token.DataPart.map(function (d) { return that.interpret(d) })
            let mPart = token.MetaPart.map(function (m) { return that.interpret(m) })

            let col = new Collection(dPart)

            col.meta = new BouillonSet(mPart)

            return col

        } else {

            return token.Value
        }
    }



    stringify(code) {

        if (code == null) return ''

        if (typeof code == "string") {
            
            let needQuotes = true

            try {

                let parsed = parser.parse(code)
                
                if (parsed.length == 1 && parsed[0].Type != "Collection")
                    needQuotes = false

            } catch(e) { }

            if (needQuotes)
                return '"' + code.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"'
            else
                return code
        }
        if (!isNaN(code)) return String(code)

        if (code instanceof Collection) {

            let that = this

            let meta = Array.from(code.meta).map(function (e) { return that.stringify(e) }).join(' ')
            let data = Array.from(code.data).map(function (e) { return that.stringify(e) }).join(' ')

            if (meta == '')
                return '{ ' + data + ' }'
            else
                return '[ ' + meta + ' | ' + data + ' ]'
        }        
    }
}

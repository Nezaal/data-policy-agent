# this is my version of rule engine 
# it will take input from ../engine/detection/test_parser.py

# test parser will output a json file 

'''

 "rule_id": "R-001",
    "rule_name": "Access to organization shall be granted...",
    "source_section": "4.1. Business Requirement for Access Control",
    "entity": "GENERIC",
    "operator": "ENFORCE",
    "evaluation_mode": "PER_RECORD",
    "severity": "MEDIUM",
    "original_text": "Access to organization shall be granted on need basis based on business and security requirements."
'''

#  i have to use this as input in rule_engine.py and produce a pyhton script or a mongodb query or hybrid.the produced query will me a rule


# rule_engine.py

import json
from rule_models import Rule
from rule_compilers import (
    PythonRuleCompiler,
    MongoRuleCompiler,
    HybridRuleCompiler
)


class RuleEngine:

    def __init__(self):
        self.python_compiler = PythonRuleCompiler()
        self.mongo_compiler = MongoRuleCompiler()
        self.hybrid_compiler = HybridRuleCompiler()


    def compile_rule(self, rule: Rule):
        if rule.evaluation_mode == "PER_RECORD":
            return self.python_compiler.compile(rule)

        if rule.evaluation_mode == "BATCH":
            return self.mongo_compiler.compile(rule)

        if rule.evaluation_mode == "HYBRID":
            return self.hybrid_compiler.compile(rule)

        raise ValueError("Unknown evaluation mode")



def main():
    with open("../engine/detection/rules.json") as f:
        rule_data = json.load(f)

    rule = Rule.from_dict(rule_data)

    engine = RuleEngine()
    compiled_rule = engine.compile_rule(rule)

    print(compiled_rule)


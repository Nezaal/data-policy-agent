from rule_models import Rule


class BaseRuleCompiler:
    def compile(self, rule):
        raise NotImplementedError

class PythonRuleCompiler(BaseRuleCompiler):

    def compile(self, rule):
        return {
            "rule_id": rule.rule_id,
            "rule_type": "PYTHON",
            "severity": rule.severity,
            "evaluation_mode": rule.evaluation_mode,
            "logic": {
                "function_name": f"rule_{rule.rule_id.replace('-', '_')}",
                "code": self._generate_code(rule)
            },
            "explanation": self._generate_explanation(rule)
        }
    def _generate_code(self, rule):
        if rule.operator == "ENFORCE":
            return (
                "if not record.get('access_reason'):\n"
                "    return False\n"
                "return True"
            )

        raise ValueError("Unsupported operator")
    def _generate_code(self, rule):
        if rule.operator == "ENFORCE":
            return (
                "if not record.get('access_reason'):\n"
                "    return False\n"
                "return True"
            )

        raise ValueError("Unsupported operator")
    def _generate_explanation(self, rule):
        return (
            "Access must be granted only when a valid business "
            "or security justification is present."
        )
class MongoRuleCompiler(BaseRuleCompiler):

    def compile(self, rule):
        return {
            "rule_id": rule.rule_id,
            "rule_type": "MONGO",
            "severity": rule.severity,
            "evaluation_mode": rule.evaluation_mode,
            "logic": {
                "query": {
                    "access_reason": {"$exists": True, "$ne": ""}
                }
            },
            "explanation": "Database records must contain a non-empty access reason."
        }


class MongoRuleCompiler(BaseRuleCompiler):

    def compile(self, rule):
        return {
            "rule_id": rule.rule_id,
            "rule_type": "MONGO",
            "severity": rule.severity,
            "evaluation_mode": rule.evaluation_mode,
            "logic": {
                "query": {
                    "access_reason": {"$exists": True, "$ne": ""}
                }
            },
            "explanation": "Database records must contain a non-empty access reason."
        }


class HybridRuleCompiler(BaseRuleCompiler):

    def compile(self, rule):
        return {
            "rule_id": rule.rule_id,
            "rule_type": "HYBRID",
            "severity": rule.severity,
            "evaluation_mode": rule.evaluation_mode,
            "logic": {
                "mongo_filter": {
                    "access_reason": {"$exists": True}
                },
                "python_check": (
                    "if len(record.get('access_reason', '')) == 0:\n"
                    "    return False\n"
                    "return True"
                )
            },
            "explanation": (
                "Records are pre-filtered in MongoDB and then "
                "validated using Python logic."
            )
        }
class RuleEngine:

    def __init__(self):
        self.python = PythonRuleCompiler()
        self.mongo = MongoRuleCompiler()
        self.hybrid = HybridRuleCompiler()
    def compile_rule(self, rule):
        if rule.evaluation_mode == "PER_RECORD":
            return self.python.compile(rule)

        if rule.evaluation_mode == "BATCH":
            return self.mongo.compile(rule)

        if rule.evaluation_mode == "HYBRID":
            return self.hybrid.compile(rule)

        raise ValueError("Unknown evaluation mode")


import json
from rule_models import Rule
from rule_engine import RuleEngine

with open("output_rule.json") as f:
    rule_data = json.load(f)

rule = Rule.from_dict(rule_data)

engine = RuleEngine()
compiled_rule_json = engine.compile_rule(rule)

print(json.dumps(compiled_rule_json, indent=2))

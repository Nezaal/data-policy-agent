# rule_models.py

from dataclasses import dataclass
from typing import Dict, Any

@dataclass
class Rule:
    rule_id: str
    rule_name: str
    source_section: str
    entity: str
    operator: str
    evaluation_mode: str
    severity: str
    original_text: str

    @staticmethod
    def from_dict(data: Dict[str, Any]) -> "Rule":
        return Rule(
            rule_id=data["rule_id"],
            rule_name=data["rule_name"],
            source_section=data["source_section"],
            entity=data["entity"],
            operator=data["operator"],
            evaluation_mode=data["evaluation_mode"],
            severity=data["severity"],
            original_text=data["original_text"]
        )

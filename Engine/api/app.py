import rule_


if __name__ == "__main__":
    import json
    from rule_models import Rule

    with open("../detection/rules.json") as f:
        rule_data = json.load(f)

    rule = Rule.from_dict(rule_data)

    engine = RuleEngine()
    compiled = engine.compile_rule(rule)

    print(json.dumps(compiled, indent=2))
